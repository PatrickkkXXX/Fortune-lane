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

export function avatarSVG(color, av, label) {
  const a = av || { s: 0, f: 0, h: 0 };
  const body = (SHAPES[a.s] || SHAPES[0])(color);
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"${label ? ` role="img" aria-label="${label}"` : ' aria-hidden="true"'}>
    <g stroke="#0d0820" stroke-width="4">${body}</g>
    <ellipse cx="37" cy="44" rx="8" ry="5" fill="#fff" opacity=".3" transform="rotate(-25 37 44)"/>
    ${FACES[a.f] || FACES[0]}${HATS[a.h] || ''}</svg>`;
}

export const randomAv = () => ({ s: Math.floor(Math.random() * 4), f: Math.floor(Math.random() * 7), h: Math.floor(Math.random() * 8) });
