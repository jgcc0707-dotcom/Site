import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const root = '/home/user/Site/corrida-dos-modelos';
const secs = process.argv.slice(2).map(Number);
const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts'), publicDir: path.join(root,'public')});
const comp = await selectComposition({serveUrl, id: 'Corrida', browserExecutable: '/opt/pw-browsers/chromium_headless_shell'});
for (const s of secs) {
  const frame = Math.round(s * 30);
  await renderStill({composition: comp, serveUrl, frame, output: `${root}/out/st/${String(frame).padStart(4,'0')}.jpg`, imageFormat: 'jpeg', jpegQuality: 80, scale: 0.4, browserExecutable: '/opt/pw-browsers/chromium_headless_shell'});
  console.log('ok', s);
}
