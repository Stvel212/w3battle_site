import { ApiError } from "./http.js";

// The maps whose games count for the ladder, by the name the bot reports (the
// map's own name in war3map.w3i), kept in ranked_maps and edited from the admin
// panel. In SQL: m.map_name IN ${rankedMapsSql}.
export const rankedMapsSql = "(SELECT name FROM ranked_maps)";
const sessions = new Set(["mmr", "legacy", "list"]);

export async function rankedMaps(db) {
  const { results } = await db.prepare("SELECT name,versions,session FROM ranked_maps ORDER BY name").all();
  return results.map((r) => ({ name: r.name, versions: r.versions ? r.versions.split(",") : [], session: r.session }));
}

// The lobby session a map and version get: 'mmr', 'legacy' or null.
export async function rankedSession(db, name, version) {
  const row = typeof name === "string" && await db.prepare("SELECT versions,session FROM ranked_maps WHERE name=?").bind(name).first();
  if (!row || row.session === "list") return null;
  return row.versions.split(",").includes(version) ? row.session : null;
}

// The admin's whole list, checked: names unique, versions without commas.
export function checkRankedMaps(list) {
  if (!Array.isArray(list) || list.length > 50) throw new ApiError(400, "invalid_ranked_maps");
  const seen = new Set();
  return list.map((m) => {
    const name = typeof m?.name === "string" ? m.name.trim() : "";
    const versions = (Array.isArray(m?.versions) ? m.versions : []).map((v) => typeof v === "string" ? v.trim() : "").filter(Boolean);
    if (!name || name.length > 100 || seen.has(name.toLowerCase()) || !sessions.has(m?.session) ||
      versions.length > 20 || versions.some((v) => v.length > 40 || v.includes(",")))
      throw new ApiError(400, "invalid_ranked_maps");
    seen.add(name.toLowerCase());
    return { name, versions: [...new Set(versions)], session: m.session };
  });
}
