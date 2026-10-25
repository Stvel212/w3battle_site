// Generated building rawcodes can move between builds with the same map version.
// Race + completed building level are stable protocol facts; keep recorded IDs intact.
const buildingRoles = Object.freeze({
  UP_FORT2: 'castle2', UP_FORT3: 'castle3',
  UP_BARRACK2: 'barrack2', UP_BARRACK3: 'barrack3', UP_BARRACK4: 'barrack4'
});

export function timelineDisplayCode(event, players, races, codes, events = []) {
  const role = buildingRoles[event[1]];
  if (!role) return event[2];
  let race = players.find(p => p.slot === event[0])?.race;
  // Use the race at the event, including rerolls, instead of relying on a final card.
  for (const previous of events) {
    if (previous === event) break;
    if (previous[0] === event[0] && previous[3] <= event[3] &&
        (previous[1] === 'INITIAL_RACE' || previous[1] === 'REPICK_RACE')) race = previous[2];
  }
  const code = races[race]?.[role];
  return code && codes[code] ? code : event[2];
}
