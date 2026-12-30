// The emoji at the head of a race's block in a changelog. The community's server emojis are named after the race (:Human:,
// :NightElf:, :KulTiras:); typed or pasted in by hand, Discord turns the name into the picture. The emoji is put in when the text is
// made (the draft from the map's history, the posted layout and its preview), and a heading is read back without it.
export const SERVER_EMOJI = /^<a?:\w{2,32}:\d{5,25}>$/;
const HEAD_EMOJI = /^(?:<a?:\w{2,32}:\d{5,25}>|:\w{2,32}:)\s*/;

// The community server's race emojis with their ids (a webhook's message needs the full code to show the picture), by the race's name
// without spaces; a code given for a race by hand wins. A race missing here falls back to :Name:.
export const SERVER_EMOJIS = {
  Arakkoa: '<:Arakkoa:1557848530121654393>', BloodElf: '<:BloodElf:1557848531581280287>', Demon: '<:Demon:1557848533401342054>',
  Draconid: '<:Draconid:1557848534990979174>', Dwarf: '<:Dwarf:1557848536811311294>', FelOrc: '<:FelOrc:1557848539025903788>',
  Gnoll: '<:Gnoll:1557848541202882610>', Goblin: '<:Goblin:1557848543979638847>', Murloc: '<:Murloc:1557848564137205832>',
  NightElf: '<:NightElf:1557848569145196594>', Rogue: '<:Rogue:1557848823123152987>', Satyr: '<:Satyr:1557848585570361435>',
  Tauren: '<:Tauren:1557848588157984779>', Troll: '<:Troll:1557848546131054683>', Undead: '<:Undead:1557848547762905178>',
  Venthyr: '<:Venthyr:1557848549733965974>', Orc: '<:Orc:1557848570625917020>', Naga: '<:Naga:1557848566741860392>',
  Human: '<:Human:1557848865510526987>', KulTiras: '<:KulTiras:1557848560890806312>', Pandaren: '<:Pandaren:1557848572056051842>',
  Vulpera: '<:Vulpera:1557848551311155290>',
  // The new name of the Undead in 1.6: the server has no emoji of its own for it.
  Scourge: '<:Undead:1557848547762905178>',
};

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
  const name = String(race || '').replace(/[^A-Za-z0-9]/g, '');
  const own = (emojis && emojis[race]) || SERVER_EMOJIS[name] || '';
  if (own === '-') return '';
  if (SERVER_EMOJI.test(own)) return own + ' ';
  return name && !NO_EMOJI.test(name) ?`:${name}: ` : '';
}
