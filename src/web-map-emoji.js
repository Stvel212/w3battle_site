// The emoji at the head of a race's block in a changelog. The community's server emojis are named after the race (:Human:,
// :NightElf:, :KulTiras:); typed or pasted in by hand, Discord turns the name into the picture. The emoji is put in when the text is
// made (the draft from the map's history, the posted layout and its preview), and a heading is read back without it.
export const SERVER_EMOJI = /^<a?:\w{2,32}:\d{5,25}>$/;
const HEAD_EMOJI = /^(?:<a?:\w{2,32}:\d{5,25}>|:\w{2,32}:)\s*/;

// Blocks that are not a race get no emoji (the name without spaces: Ultimates).
export const NO_EMOJI = /^ultimates?$/i;

// A race heading's name: the bold marks and a leading emoji taken off.
export const raceName = heading => String(heading || '').replace(/\*\*/g, '').trim().replace(HEAD_EMOJI, '').trim();

// A races section with every race heading (# or ##) written as "## <emoji>**Name**": the emoji put in where it is missing or wrong;
// a server emoji already there is kept. Saved changelogs are brought to this form whenever they are saved.
export function withRaceEmoji(text) {
  return String(text || '').replace(/^#{1,2}[ \t]+(.+)$/gm, (line, head) => {
    const name = raceName(head);
    if (!name) return line;
    const own = HEAD_EMOJI.exec(head.replace(/\*\*/g, '').trim());
    const emoji = own && SERVER_EMOJI.test(own[0].trim()) ? own[0].trim() + ' ' : raceEmoji({}, name);
    return `## ${emoji}**${name}**`;
  });
}

// "Night Elf" ->":NightElf: "; a server emoji given for the race is used as it is; "-" for a race leaves it without.
export function raceEmoji(emojis, race) {
  const own = (emojis && emojis[race]) || '';
  if (own === '-') return '';
  if (SERVER_EMOJI.test(own)) return own + ' ';
  const name = String(race || '').replace(/[^A-Za-z0-9]/g, '');
  return name && !NO_EMOJI.test(name) ?`:${name}: ` : '';
}
