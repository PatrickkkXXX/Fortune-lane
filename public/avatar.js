// Fortune Lane avatars: a coloured body + face + hat, drawn as SVG.
const INK = '#1c1438';
const line = (d, w = 4) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

export const AV_NAMES = {
  s: ['Round', 'Square', 'Bean', 'Drop'],
  f: ['Happy', 'Cool', 'Wink', 'Wow', 'Sleepy', 'Rich', 'Grumpy'],
  h: ['No hat', 'Crown', 'Top hat', 'Party hat', 'Cap', 'Headphones', 'Bow', 'Antenna'],
};

const SHAPES = [
  (c) => `<circle cx="50" cy="60" r="34" fill="${c}"/>`,
  (c) => `<rect x="17" y="27" width="66" height="66" rx="20" fill="${c}"/>`,
  (c) => `<path d="M50 26c21 0 34 14 34 34 0 22-12 32-34 32S16 82 16 60c0-20 13-34 34-34z" transform="rotate(-8 50 60)" fill="${c}"/>`,
  (c) => `<path d="M50 20c16 16 34 30 34 46a34 34 0 0 1-68 0c0-16 18-30 34-46z" fill="${c}"/>`,
];

const FACES = [
  // Happy
  `<circle cx="40" cy="58" r="4.5" fill="${INK}"/><circle cx="60" cy="58" r="4.5" fill="${INK}"/><circle cx="32" cy="68" r="4" fill="#ff6b8a" opacity=".55"/><circle cx="68" cy="68" r="4" fill="#ff6b8a" opacity=".55"/>${line('M41 70q9 9 18 0')}`,
  // Cool
  `<path d="M27 52h46v6c0 7-4 10-10 10h-3c-6 0-8-4-10-8-2 4-4 8-10 8h-3c-6 0-10-3-10-10z" fill="${INK}"/><path d="M33 55h8" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>${line('M43 77q7 3 14-2')}`,
  // Wink
  `<circle cx="40" cy="58" r="4.5" fill="${INK}"/>${line('M55 59q5-6 10 0')}<path d="M40 69h20c0 6-4 10-10 10s-10-4-10-10z" fill="${INK}"/><path d="M45 75q5 3 10 0" fill="#ff6b8a"/>`,
  // Wow
  `<circle cx="39" cy="57" r="7" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="61" cy="57" r="7" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="40" cy="58" r="3.2" fill="${INK}"/><circle cx="62" cy="58" r="3.2" fill="${INK}"/><ellipse cx="50" cy="75" rx="5" ry="6" fill="${INK}"/>`,
  // Sleepy
  `${line('M34 59q5 4 10 0')}${line('M56 59q5 4 10 0')}${line('M46 73q4 3 8 0', 3.5)}<text x="68" y="42" font-size="13" font-weight="800" font-family="sans-serif" fill="${INK}">z</text><text x="76" y="33" font-size="9" font-weight="800" font-family="sans-serif" fill="${INK}">z</text>`,
  // Rich
  `<text x="40" y="63" font-size="16" font-weight="900" font-family="sans-serif" text-anchor="middle" fill="${INK}">$</text><text x="60" y="63" font-size="16" font-weight="900" font-family="sans-serif" text-anchor="middle" fill="${INK}">$</text><path d="M37 68h26c0 8-6 13-13 13s-13-5-13-13z" fill="${INK}"/><rect x="41" y="68" width="18" height="4" fill="#fff"/>`,
  // Grumpy
  `${line('M33 50l11 4')}${line('M67 50l-11 4')}<circle cx="40" cy="60" r="4" fill="${INK}"/><circle cx="60" cy="60" r="4" fill="${INK}"/>${line('M41 77q9-7 18 0')}`,
];

const S3 = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
const HATS = [
  '',
  `<path d="M31 32l4-17 9 9 6-13 6 13 9-9 4 17z" fill="#ffd166" ${S3}/><circle cx="50" cy="25" r="3" fill="#ff5a5f"/>`,
  `<rect x="33" y="4" width="34" height="24" rx="3" fill="${INK}"/><rect x="33" y="19" width="34" height="5" fill="#ff5a5f"/><rect x="24" y="26" width="52" height="7" rx="3.5" fill="${INK}"/>`,
  `<path d="M37 33l13-29 13 29z" fill="#7c6cff" ${S3}/><path d="M42 24l13-6M46 15l7-3" stroke="#ffd166" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="5" r="4.5" fill="#ff6bd6" ${S3}/>`,
  `<path d="M27 37a23 19 0 0 1 46 0z" fill="#ff5a5f" ${S3}/><path d="M62 33h20a3.5 3.5 0 0 1 0 7H62z" fill="#ff5a5f" ${S3}/><circle cx="50" cy="18" r="3" fill="${INK}"/>`,
  `<path d="M17 60a33 33 0 0 1 66 0" fill="none" stroke="${INK}" stroke-width="6"/><rect x="9" y="52" width="15" height="22" rx="7" fill="#2ec4f1" ${S3}/><rect x="76" y="52" width="15" height="22" rx="7" fill="#2ec4f1" ${S3}/>`,
  `<path d="M50 28l-17-11v22zM50 28l17-11v22z" fill="#ff6bd6" ${S3}/><circle cx="50" cy="28" r="5" fill="#ff6bd6" ${S3}/>`,
  `<path d="M50 28V9" stroke="${INK}" stroke-width="3"/><circle cx="50" cy="8" r="6.5" fill="#4cd97b" ${S3}/>`,
];

// Shown instead of the face (or over the photo) while a player is in debt.
const CRY_FACE = `${line('M33 55q6-5 12 0')}${line('M55 55q6-5 12 0')}<path d="M40 80q10-12 20 0z" fill="${INK}"/><path d="M44 78q6-3 12 0" fill="#ff6b8a"/>`;
const TEARS = `<path class="tear" d="M37 60q-3 10 0 22" stroke="#5cc8ff" stroke-width="4" stroke-linecap="round" fill="none"/><path class="tear t2" d="M63 60q3 10 0 22" stroke="#5cc8ff" stroke-width="4" stroke-linecap="round" fill="none"/><circle class="drop" cx="36" cy="84" r="3.2" fill="#5cc8ff"/><circle class="drop d2" cx="64" cy="84" r="3.2" fill="#5cc8ff"/>`;
const CLOUD = `<g class="cloud"><path d="M28 14a8 8 0 0 1 14-5 10 10 0 0 1 18 2 7 7 0 0 1 2 13H30a7 7 0 0 1-2-10z" fill="#8a87a8" stroke="${INK}" stroke-width="2"/><path class="rain" d="M36 26l-2 6M48 26l-2 6M60 26l-2 6" stroke="#5cc8ff" stroke-width="2.5" stroke-linecap="round"/></g>`;
// Emotions a player can put on their avatar for a little while.
export const MOODS = [
  ['laugh', '😂', 'Laughing'], ['cry', '😭', 'Crying'], ['angry', '😡', 'Angry'], ['love', '😍', 'In love'],
  ['shock', '😱', 'Shocked'], ['cool', '😎', 'Cool'], ['sleepy', '😴', 'Sleepy'], ['sick', '🤢', 'Sick'],
];
const heart = (x, y, k = 1, cls = '') => `<path class="${cls}" d="M${x} ${y + 6 * k}l${-7 * k} ${-7 * k}a${4.2 * k} ${4.2 * k} 0 0 1 ${7 * k} ${-5 * k} ${4.2 * k} ${4.2 * k} 0 0 1 ${7 * k} ${5 * k}z" fill="#ff3b6b" stroke="${INK}" stroke-width="${1.6 * k}"/>`;
const SWEAT = `<path class="sweat" d="M74 38q-5 8 0 11 5-3 0-11z" fill="#7fd8ff" stroke="${INK}" stroke-width="1.6"/>`;
const MOOD_ART = {
  laugh: {
    face: `${line('M33 60q6-8 12 0')}${line('M55 60q6-8 12 0')}<path d="M35 68h30c0 10-7 16-15 16s-15-6-15-16z" fill="${INK}"/><path d="M42 79q8 5 16 0" fill="#ff6b8a"/>`,
    extra: `<circle class="drop" cx="29" cy="64" r="3.4" fill="#5cc8ff"/><circle class="drop d2" cx="71" cy="64" r="3.4" fill="#5cc8ff"/><text class="haha" x="78" y="30" font-size="12" font-weight="900" font-family="sans-serif" fill="#ffd166" stroke="${INK}" stroke-width="1" text-anchor="middle">HA</text>`,
  },
  angry: {
    tint: ['#ff2a2a', .38],
    face: `${line('M30 49l14 7', 5)}${line('M70 49l-14 7', 5)}<circle cx="40" cy="61" r="4" fill="${INK}"/><circle cx="60" cy="61" r="4" fill="${INK}"/>${line('M39 80q11-10 22 0', 4.5)}`,
    extra: `<g class="steam"><circle cx="16" cy="34" r="6" fill="#eee"/><circle cx="10" cy="26" r="4.5" fill="#eee"/></g><g class="steam s2"><circle cx="84" cy="34" r="6" fill="#eee"/><circle cx="90" cy="26" r="4.5" fill="#eee"/></g><path class="vein" d="M64 30l5 5M74 30l-5 5M64 40l5-5M74 40l-5-5" stroke="#ff2a2a" stroke-width="3.2" stroke-linecap="round"/>`,
  },
  love: {
    face: `${heart(40, 54)}${heart(60, 54)}${line('M41 72q9 8 18 0')}<circle cx="32" cy="68" r="4" fill="#ff6b8a" opacity=".7"/><circle cx="68" cy="68" r="4" fill="#ff6b8a" opacity=".7"/>`,
    extra: `${heart(78, 22, .8, 'fh')}${heart(22, 18, .6, 'fh f2')}${heart(52, 8, .55, 'fh f3')}`,
  },
  shock: {
    tint: ['#7fb5ff', .3],
    face: `<circle cx="39" cy="56" r="8.5" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="61" cy="56" r="8.5" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="39" cy="56" r="2.6" fill="${INK}"/><circle cx="61" cy="56" r="2.6" fill="${INK}"/><ellipse cx="50" cy="78" rx="6" ry="8" fill="${INK}"/>`,
    extra: `${SWEAT}<text class="bang" x="22" y="30" font-size="18" font-weight="900" font-family="sans-serif" fill="#ffd166" stroke="${INK}" stroke-width="1.2" text-anchor="middle">!</text>`,
  },
  cool: {
    face: `<path d="M26 52h48v6c0 7-4 10-10 10h-4c-6 0-8-4-10-8-2 4-4 8-10 8h-4c-6 0-10-3-10-10z" fill="${INK}"/><path d="M32 55h9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>${line('M42 77q8 4 16-2')}`,
    extra: `<path class="spark" d="M80 30l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`,
  },
  sleepy: {
    face: `${line('M33 59q6 5 12 0')}${line('M55 59q6 5 12 0')}<ellipse cx="50" cy="75" rx="4" ry="3" fill="${INK}"/><circle class="bubl" cx="58" cy="76" r="4" fill="#bfe9ff" stroke="${INK}" stroke-width="1.4" opacity=".9"/>`,
    extra: `<g class="zz"><text x="70" y="40" font-size="14" font-weight="900" font-family="sans-serif" fill="#fff" stroke="${INK}" stroke-width="1">Z</text><text x="80" y="28" font-size="10" font-weight="900" font-family="sans-serif" fill="#fff" stroke="${INK}" stroke-width="1">z</text></g>`,
  },
  sick: {
    tint: ['#62d26f', .5],
    face: `${line('M34 54l9 5-9 5', 3.5)}${line('M66 54l-9 5 9 5', 3.5)}${line('M37 78q3.25-4 6.5 0t6.5 0 6.5 0 6.5 0', 3.5)}`,
    extra: SWEAT,
  },
};
const MOOD_EMOJI = Object.fromEntries(MOODS.map(([k, e]) => [k, e]));
const badge = (mood) => `<g class="mbadge"><circle cx="80" cy="82" r="13" fill="#fff" stroke="${INK}" stroke-width="2.5"/><text x="80" y="88" font-size="16" text-anchor="middle">${MOOD_EMOJI[mood]}</text></g>`;

const IMG_OK = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/;
let uid = 0;
export function avatarSVG(color, av, label, mood) {
  const sad = mood === 'cry';
  const art = MOOD_ART[mood];
  const a = av || { s: 0, f: 0, h: 0 };
  const shape = SHAPES[a.s] || SHAPES[0];
  const aria = label ? ` role="img" aria-label="${label}"` : ' aria-hidden="true"';
  if (typeof a.img === 'string' && IMG_OK.test(a.img)) {
    // Photo avatar: the picture fills the body shape, with a coloured rim and the chosen hat on top.
    const id = 'avc' + (++uid);
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"${aria}>
      <defs><clipPath id="${id}">${shape('#fff')}</clipPath></defs>
      <g stroke="#0d0820" stroke-width="9">${shape(color)}</g>
      <g stroke="${color}" stroke-width="5">${shape(color)}</g>
      <image href="${a.img}" x="10" y="20" width="80" height="80" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>
      ${sad ? TEARS + CLOUD : art ? (art.tint ? `<g opacity="${art.tint[1] * .7}">${shape(art.tint[0])}</g>` : '') + (HATS[a.h] || '') + art.extra + badge(mood) : HATS[a.h] || ''}</svg>`;
  }
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"${aria}>
    <g stroke="#0d0820" stroke-width="4">${shape(color)}</g>
    <ellipse cx="37" cy="44" rx="8" ry="5" fill="#fff" opacity=".3" transform="rotate(-25 37 44)"/>
    ${art?.tint ? `<g opacity="${art.tint[1]}">${shape(art.tint[0])}</g>` : ''}
    ${sad ? CRY_FACE + TEARS + CLOUD : art ? art.face + (HATS[a.h] || '') + art.extra : (FACES[a.f] || FACES[0]) + (HATS[a.h] || '')}</svg>`;
}

// Turn an uploaded picture into a small centred square JPEG data URL.
export async function photoToDataURL(file, size = 96) {
  if (!file || !/^image\//.test(file.type)) throw new Error('Please choose an image file');
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('That image could not be opened')); i.src = url; });
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    const c = document.createElement('canvas'); c.width = c.height = size;
    const g = c.getContext('2d');
    g.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 3, side, side, 0, 0, size, size);
    for (const q of [0.8, 0.65, 0.5]) { const d = c.toDataURL('image/jpeg', q); if (d.length <= 22000) return d; }
    return c.toDataURL('image/jpeg', 0.4);
  } finally { URL.revokeObjectURL(url); }
}

export const randomAv = () => ({ s: Math.floor(Math.random() * 4), f: Math.floor(Math.random() * 7), h: Math.floor(Math.random() * 8) });
