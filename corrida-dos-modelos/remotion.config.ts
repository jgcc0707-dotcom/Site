import {Config} from '@remotion/cli/config';

// Usa o Chromium que já vem instalado nesta máquina.
Config.setBrowserExecutable('/opt/pw-browsers/chromium_headless_shell');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setConcurrency(4);
