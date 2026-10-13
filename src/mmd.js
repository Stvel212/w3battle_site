import { ApiError, isSlot } from "./http.js";

// MMD v1 escapes spaces and backslashes with a backslash; it is not CSV or JSON.
export function tokenize(message) {
  if (
    typeof message !== "string" ||
    message.length > 1024 ||
    /[\x00-\x1f]/.test(message)
  )
    throw new ApiError(400, "invalid_mmd_message");
  const tokens = [];
  let word = "",
    escaped = false;
  for (const character of message) {
    if (escaped) {
      if (character !== " " && character !== "\\")
        throw new ApiError(400, "invalid_mmd_escape");
      word += character;
      escaped = false;
    } else if (character === "\\") escaped = true;
    else if (character === " ") {
      if (word) tokens.push(word);
      word = "";
    } else word += character;
  }
  if (escaped) throw new ApiError(400, "invalid_mmd_escape");
  if (word) tokens.push(word);
  return tokens;
}
function slot(value) {
  if (!/^[0-3]$/.test(value ?? "")) throw new ApiError(400, "invalid_mmd_slot");
  return +value;
}

export function parseMmd(messages, sender, roster) {
  if (
    !isSlot(sender) ||
    !Array.isArray(messages) ||
    messages.length < 1 ||
    messages.length > 128
  )
    throw new ApiError(400, "invalid_mmd_report");
  const observations = {};
  let voidReason = null;
  for (const message of messages) {
    const parts = tokenize(message);
    const [command, ...args] = parts;
    if (command === "init") {
      if (args[0] === "version") {
        if (args.length !== 3 || args[1] !== "1" || args[2] !== "1")
          throw new ApiError(400, "unsupported_mmd_version");
      } else if (args[0] === "pid") {
        if (args.length !== 3) throw new ApiError(400, "invalid_mmd_player");
        const player = roster.find((p) => p.slot === slot(args[1]));
        if (!player || args[2] !== player.game_name)
          throw new ApiError(409, "mmd_roster_mismatch");
      } else throw new ApiError(400, "invalid_mmd_init");
    } else if (command === "FlagP") {
      if (args.length !== 2) throw new ApiError(400, "invalid_mmd_flag");
      const subject = slot(args[0]);
      const result =
        args[1] === "winner"
          ? "WIN"
          : args[1] === "loser"
            ? "LOSS"
            : args[1] === "drawer"
              ? "DRAW"
              : null;
      if (args[1] === "practicing") {
        voidReason = "practice";
        continue;
      }
      if (args[1] === "leaver") continue; // Departure alone does not prove a game outcome.
      if (!result) throw new ApiError(400, "invalid_mmd_flag");
      if (observations[subject] && observations[subject] !== result)
        throw new ApiError(409, "conflicting_mmd_flags");
      observations[subject] = result;
      if (result === "DRAW") voidReason = "draw";
    } else if (
      ![
        "DefVarP",
        "VarP",
        "DefEvent",
        "Event",
        "setting",
        "custom",
        "Custom",
        "Blank",
      ].includes(command)
    ) {
      throw new ApiError(400, "unsupported_mmd_command");
    }
  }
  if (Object.values(observations).filter((v) => v === "WIN").length > 1)
    throw new ApiError(409, "multiple_winners");
  if (
    Object.keys(observations).length === 4 &&
    Object.values(observations).every((v) => v === "LOSS")
  )
    voidReason = "remake";
  const outcome = voidReason ? "VOID" : observations[sender];
  if (!outcome) throw new ApiError(400, "sender_outcome_missing");
  // A terminal ballot is canonical: irrelevant MMD variables/order do not break retries.
  return {
    outcome,
    voidReason,
    observations: Object.fromEntries(
      Object.entries(observations).sort(([a], [b]) => +a - +b),
    ),
  };
}
