// Icônes YAKIN (traits SVG, héritent de la couleur du texte).
const ICON_PATHS = {
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
  heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 9c0 6-8 11-8 11z"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 119.5 4a7 7 0 0010.500 10.500z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  beads: '<circle cx="12" cy="4.500" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="18" cy="15" r="2"/><circle cx="12" cy="18.500" r="2"/><circle cx="6" cy="15" r="2"/><circle cx="6" cy="8" r="2"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  hands: '<path d="M11 20v-6L8 9.500c-1-1.500-3-.500-2 1.500l2 5-1 4"/><path d="M13 20v-6l3-4.500c1-1.500 3-.500 2 1.500l-2 5 1 4"/><path d="M12 3v3M8 4l1 2M16 4l-1 2"/>',
  pen: '<path d="M4 20l4-1L19 8a2.800 2.800 0 00-4-4L4 15z"/><path d="M13 6l4 4"/>',
  path: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3.500 3.500 0 000-7H8a3.500 3.500 0 010-7h8"/>',
  leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 20c3-6 6-8 10-10"/>',
  help: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.500"/><path d="M5.600 5.600l3.900 3.900M14.500 14.500l3.900 3.900M18.400 5.600l-3.900 3.900M9.500 14.500l-3.900 3.900"/>',
  shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
  bag: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5h6v3M3 13h18"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9c-1-1.500-6-2-6 .800s6 1.700 6 4.500-5 2.500-6 .800M12 6v12"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>',
  wave: '<path d="M3 9c3-4 6 4 9 0s6 4 9 0M3 16c3-4 6 4 9 0s6 4 9 0"/>',
  back: '<path d="M4 12a8 8 0 108-8 8 8 0 00-6 3"/><path d="M5 3v5h5"/>',
  battery: '<rect x="3" y="8" width="16" height="9" rx="2"/><path d="M21 11v3M7 11v3"/>'
};
const icon = (n, cls) => '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON_PATHS[n] || "") + '</svg>';
const TOPIC_ICONS = { work: "bag", finance: "coin", destiny: "compass", future: "wave", prayer: "moon", loss: "heart", lonely: "user", mistake: "back", tired: "battery", grateful: "sun" };
const JOURNEY_ICONS = { tawakkul: "sun", sabr: "leaf", qadar: "compass", salah: "moon" };
TOPICS.forEach(x => { x.icon = icon(TOPIC_ICONS[x.id] || "leaf"); });
JOURNEYS.forEach(x => { x.icon = icon(JOURNEY_ICONS[x.id] || "path"); });
