/**
 * Ilustrações em traço, no estilo dos desenhos do cardápio impresso (linha preta, mão livre).
 * Todas em viewBox 120×120, stroke = currentColor.
 */
window.NEMUI_ILUS = (() => {
  const s = (body) =>
    `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  return {
    xicara: s(`<path d="M28 52c-1 22 9 36 30 37 20 1 31-12 32-36"/><path d="M27 51c8-5 54-6 64 1"/><path d="M90 58c10-3 17 3 15 11-2 9-12 11-17 8"/><path d="M18 92c14 8 70 8 86-1"/><ellipse cx="59" cy="52" rx="24" ry="4.5"/><path d="M50 51c3-4 10-6 14-2-4 1-6 3-6 5"/><path d="M50 30c-4-6 4-9 0-15M62 32c-4-7 5-10 0-17"/>`),
    caneca: s(`<path d="M32 36l3 50c1 6 6 9 13 9h21c7 0 11-4 12-10l3-49"/><path d="M31 36c10 3 45 4 54-1"/><path d="M83 47c11-2 17 5 15 13-2 9-11 11-17 9"/><path d="M41 50c10 2 26 2 35 0"/><path d="M54 26c-4-5 3-8 0-13M66 27c-4-6 4-9 0-14"/>`),
    copo: s(`<path d="M34 24l8 72c1 4 4 6 9 6h18c5 0 8-2 9-6l8-72"/><path d="M33 24c14 3 40 3 54 0"/><path d="M38 52c13 3 31 3 44 0"/><rect x="47" y="34" width="11" height="10" rx="2" transform="rotate(-12 52 39)"/><rect x="62" y="38" width="10" height="9" rx="2" transform="rotate(10 67 42)"/><path d="M66 24l12-18"/>`),
    gergelim: s(`<path d="M34 28l7 68c1 4 4 6 9 6h20c5 0 8-2 9-6l7-68"/><path d="M33 28c14 3 41 3 54 0"/><path d="M38 60c12 3 32 3 44 0"/><path d="M48 72l3 2M60 80l3-2M70 70l2 3M54 88l3 1M66 92l2-2M44 84l2 2" stroke-width="4"/><path d="M68 28l10-20"/>`),
    matcha: s(`<path d="M36 26l7 70c1 4 4 6 9 6h18c5 0 8-2 9-6l7-70"/><path d="M35 26c14 3 38 3 52 0"/><path d="M40 56c6-3 12 3 18 0s12-3 18 0 8 1 8 1"/><path d="M94 20v16c0 4 3 6 6 6s6-2 6-6V20"/><path d="M96 42c-2 16-1 28 4 34M104 42c2 16 1 28-4 34M100 42v34"/><rect x="95" y="14" width="10" height="7" rx="2"/>`),
    manga: s(`<path d="M34 28l7 68c1 4 4 6 9 6h20c5 0 8-2 9-6l7-68"/><path d="M33 28c14 3 41 3 54 0"/><path d="M39 64c12 3 30 3 42 0"/><path d="M40 82c10 2 28 2 38 0"/><path d="M84 12c10-4 22 4 20 14-2 9-14 12-21 6-6-5-6-16 1-20z"/><path d="M92 12c1-4 4-6 8-6"/>`),
    morango: s(`<path d="M34 28l7 68c1 4 4 6 9 6h20c5 0 8-2 9-6l7-68"/><path d="M33 28c14 3 41 3 54 0"/><path d="M39 62c12 3 30 3 42 0"/><path d="M40 84c10 2 28 2 38 0"/><path d="M90 16c9 0 15 6 13 14-2 7-8 13-13 15-5-2-11-8-13-15-2-8 4-14 13-14z"/><path d="M84 16c3-4 9-4 12 0M90 14V8"/><path d="M86 26h0M94 28h0M90 34h0" stroke-width="4"/>`),
    soda: s(`<path d="M38 20l6 76c1 4 3 6 8 6h16c5 0 7-2 8-6l6-76"/><path d="M37 20c14 3 32 3 46 0"/><circle cx="52" cy="70" r="3"/><circle cx="64" cy="58" r="2.5"/><circle cx="58" cy="84" r="2.5"/><circle cx="68" cy="76" r="3"/><circle cx="56" cy="44" r="2.5"/><path d="M78 36c8-2 16 4 15 12"/><path d="M66 20l8-16"/>`),
    sanduiche: s(`<path d="M16 66L64 24l42 38"/><path d="M16 66l2 12 88-4-2-12"/><path d="M18 78l2 12 86-4-2-12"/><path d="M26 74c8-3 14 3 22 0s14-3 22 0 14 3 22 0 8-2 12-2"/><path d="M64 24l3 4"/>`),
    tamago: s(`<path d="M14 70L62 26l44 40"/><path d="M14 70l2 14 90-4-2-14"/><path d="M24 76c4-6 10-8 16-6 6-8 16-8 22-2 6-6 16-6 22 0 6-4 14-2 18 4"/><circle cx="58" cy="60" r="9"/><circle cx="58" cy="60" r="3.5"/>`),
    paodequeijo: s(`<path d="M24 74c-4-20 12-36 34-36 24 0 40 16 36 36-3 14-18 20-35 20S27 88 24 74z"/><path d="M38 58c4-3 9-4 12-2M66 56c5 0 9 2 11 6"/><path d="M50 74c4 4 12 4 16 0"/><path d="M80 34c4-8 14-8 18 0 4 8-4 16-9 16s-13-8-9-16z"/>`),
    pao: s(`<path d="M22 54c0-14 10-22 20-22 6 0 10 3 12 6 3-5 9-8 16-8 14 0 26 10 26 24v32c0 4-3 6-7 6H29c-4 0-7-2-7-6z"/><path d="M34 60c8-2 14 4 22 2s16-4 24-1"/><path d="M40 76c6 2 12 2 18 0"/>`),
    graos: s(`<ellipse cx="40" cy="50" rx="14" ry="20" transform="rotate(-25 40 50)"/><path d="M33 34c6 8 6 24 14 32"/><ellipse cx="78" cy="72" rx="14" ry="20" transform="rotate(20 78 72)"/><path d="M84 56c-6 8-4 24-12 32"/>`),
  };
})();
