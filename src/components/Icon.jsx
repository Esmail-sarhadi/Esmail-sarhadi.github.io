const SHAPES = {
  shield: ['<path d="M22 4 L38 10 V22 C38 31 31 37.5 22 40 C13 37.5 6 31 6 22 V10 Z"/>', '<path d="M14.5 22 L20 27.5 L30.5 16.5" stroke-width="2.4"/>'],
  ota: ['<rect x="12" y="14" width="20" height="16" rx="3"/><path d="M22 30 V38 M16 38 H28 M17 5 V9 M22 3 V9 M27 5 V9"/>', '<path d="M17.5 13 L22 8 L26.5 13" stroke-width="2.2"/>'],
  network: ['<circle cx="22" cy="9" r="4"/><circle cx="8" cy="34" r="4"/><circle cx="36" cy="34" r="4"/>', '<circle cx="22" cy="25" r="3.2"/><path d="M22 13 V21.8 M19.5 27.5 L11 31 M24.5 27.5 L33 31"/>'],
  drive: ['<circle cx="22" cy="22" r="16"/><circle cx="22" cy="22" r="4"/>', '<path d="M22 6 V14 M22 30 V38 M6 22 H14 M30 22 H38 M11 11 L17 17 M27 27 L33 33"/>'],
  radio: ['<circle cx="22" cy="30" r="3"/><path d="M22 27 V40"/>', '<path d="M15 23 a10 10 0 0 1 14 0 M10.5 18 a17 17 0 0 1 23 0 M6 13 a24 24 0 0 1 32 0"/>'],
  nodes: ['<circle cx="8" cy="10" r="3.4"/><circle cx="36" cy="10" r="3.4"/><circle cx="8" cy="34" r="3.4"/>', '<circle cx="22" cy="22" r="5"/><path d="M11 12.5 L18 19 M33 12.5 L26 19 M11 31.5 L18 25 M26 26 L34 35" stroke-dasharray="2 3"/>'],
  pulse: ['<path d="M3 22 H12 L16 10 L21 34 L26 18 L29 22 H41" stroke-width="2"/>'],
  skeleton: ['<path d="M22 4 a9 9 0 0 1 9 9 c0 4 -2 6 -2 9 h-14 c0 -3 -2 -5 -2 -9 a9 9 0 0 1 9-9 Z"/>', '<circle cx="18" cy="13" r="2.2"/><circle cx="26" cy="13" r="2.2"/><path d="M15 30 V40 M29 30 V40 M19 30 V40 M25 30 V40 M22 30 V40"/>'],
  phone: ['<rect x="12" y="3" width="20" height="38" rx="5"/><path d="M18 8 H26 M15 20 H21 M15 25 H29 M15 30 H25"/>'],
  gateway: ['<rect x="4" y="15" width="36" height="14" rx="4"/><circle cx="12" cy="22" r="2"/><circle cx="19" cy="22" r="2"/>', '<path d="M30 22 H34 M22 15 V8 M22 29 V36 M12 8 L22 4 L32 8 M12 36 L22 40 L32 36"/>'],
  check: ['<rect x="5" y="5" width="34" height="34" rx="7"/><path d="M13 22 L19.5 28.5 L32 15" stroke-width="2.6"/>'],
  wave: ['<path d="M3 22 H8 L12 10 L17 34 L22 16 L26 26 L29 22 H41" stroke-width="2"/>'],
};

const CACHE = Object.fromEntries(
  Object.entries(SHAPES).map(([k, parts]) => [
    k,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${parts.join("")}</g></svg>`,
  ])
);

/* Pictograms are static strings; inlining them keeps the bundle free of an icon library. */
export function Icon({ name, size = 44 }) {
  return (
    <span
      aria-hidden="true"
      style={{ display: "contents" }}
      dangerouslySetInnerHTML={{ __html: (CACHE[name] || CACHE.wave).replace("<svg ", `<svg width="${size}" height="${size}" `) }}
    />
  );
}
