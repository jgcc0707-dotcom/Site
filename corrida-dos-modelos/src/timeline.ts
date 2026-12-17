import {sec} from './theme';
import SYNC from './sync.json';

type Sync = {id: number; start: number; end: number; words: [number, number][]};
const sync = (id: number) => (SYNC as Sync[]).find((x) => x.id === id);

/**
 * Narração. O texto entre ** é a palavra-chave da frase.
 * start/end em segundos são estimativas. Os tempos reais de cada palavra
 * vêm de src/sync.json, gerado por tools/sincronizar.py a partir do áudio.
 */
export type Pos = 'top' | 'upper' | 'center' | 'lower';
export type Phrase = {id: number; text: string; start: number; end: number; pos: Pos};

export const PHRASES: Phrase[] = [
  {id: 1, text: 'Você está usando o modelo **errado** do Claude!', start: 0.2, end: 2.7, pos: 'top'},
  {id: 2, text: 'E eu vou te provar numa **corrida**!', start: 2.8, end: 4.6, pos: 'top'},
  {id: 3, text: 'Corrida 1: tarefa **rápida**. Resumir um e-mail.', start: 5.0, end: 8.2, pos: 'top'},
  {id: 4, text: 'Vai! O **Haiku** já terminou… e o Opus ainda está **pensando**.', start: 8.4, end: 12.4, pos: 'top'},
  {id: 5, text: 'Usar Opus pra isso é ir de **Fórmula 1** na padaria.', start: 12.6, end: 15.6, pos: 'top'},
  {id: 6, text: 'Corrida 2: o **dia a dia**. Escrever, analisar, programar.', start: 16.0, end: 19.6, pos: 'top'},
  {id: 7, text: 'Aqui o **Sonnet** voa! Rápido e inteligente.', start: 19.8, end: 22.6, pos: 'top'},
  {id: 8, text: 'Corrida 3: um projeto **complexo**, cheio de obstáculos.', start: 23.0, end: 26.4, pos: 'top'},
  {id: 9, text: 'O Haiku **bateu**! O Sonnet perdeu o **fôlego**!', start: 26.6, end: 29.6, pos: 'top'},
  {id: 10, text: 'E o **Opus** passa por tudo!', start: 29.8, end: 31.8, pos: 'top'},
  {id: 11, text: 'Não existe modelo **melhor**. Existe o modelo **certo** pra cada corrida.', start: 32.2, end: 36.8, pos: 'top'},
  {id: 12, text: 'Comenta **"GUIA"** que eu te mando o guia do Claude para iniciantes.', start: 50.7, end: 54.3, pos: 'center'},
];

// Com o áudio sincronizado, início e fim de cada frase vêm da voz.
for (const p of PHRASES) {
  const s = sync(p.id);
  if (s) {
    p.start = s.start;
    p.end = s.end;
  }
}

/** Áudio atual: 50,3 s (frases 1 a 11). A frase 12 (CTA) ainda não foi gravada: tempo provisório. */
export const TOTAL_SECONDS = 56;

export type Word = {text: string; key: boolean; from: number; to: number; i: number};

/** Divide a frase em palavras e estima o tempo de cada uma pelo tamanho. */
export const wordsOf = (p: Phrase): Word[] => {
  let inKey = false;
  const raw = p.text.split(' ').map((tok) => {
    let t = tok;
    const opens = t.startsWith('**');
    if (opens) {
      inKey = true;
      t = t.slice(2);
    }
    const key = inKey;
    if (t.includes('**')) {
      inKey = false;
      t = t.replace('**', '');
    }
    return {text: t, key};
  });
  const s = sync(p.id);
  if (s && s.words.length === raw.length) {
    return raw.map((w, i) => ({...w, from: sec(s.words[i][0]), to: sec(s.words[i][1]), i}));
  }
  const weight = (t: string) => t.length + 2 + (/[.,!?…:]$/.test(t) ? 4 : 0);
  const total = raw.reduce((s, w) => s + weight(w.text), 0);
  const span = p.end - p.start;
  let acc = p.start;
  return raw.map((w, i) => {
    const d = (weight(w.text) / total) * span;
    const out = {...w, from: sec(acc), to: sec(acc + d), i};
    acc += d;
    return out;
  });
};

export const phrase = (id: number) => PHRASES.find((p) => p.id === id)!;

/** Frame em que começa a palavra (procura pelo texto, sem pontuação). */
export const at = (id: number, word: string, nth = 0) => {
  const clean = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  const ws = wordsOf(phrase(id)).filter((w) => clean(w.text) === clean(word));
  return ws[nth]?.from ?? sec(phrase(id).start);
};
