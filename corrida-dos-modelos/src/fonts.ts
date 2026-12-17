import {continueRender, delayRender, staticFile} from 'remotion';

const faces: [string, string, string][] = [
  ['Unbounded', 'fonts/unbounded-800.woff2', '800'],
  ['Unbounded', 'fonts/unbounded-700.woff2', '700'],
  ['JetBrains Mono', 'fonts/mono-500.woff2', '500'],
  ['JetBrains Mono', 'fonts/mono-700.woff2', '700'],
];

const handle = delayRender('Carregando fontes');
Promise.all(
  faces.map(([family, file, weight]) =>
    new FontFace(family, `url(${staticFile(file)}) format("woff2")`, {weight})
      .load()
      .then((f) => document.fonts.add(f)),
  ),
).then(() => continueRender(handle));
