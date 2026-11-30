import { useCallback, useEffect, useState } from 'react';
import type { Menu } from './types';
import { parseMenu } from './validate';
import { asset } from '@/lib/asset';

/** O cardápio vive em /public/cardapio.json e pode ser atualizado sem recompilar o site. */
export const MENU_URL = asset('cardapio.json');

type State =
  | { status: 'loading'; menu: null; error: null }
  | { status: 'ready'; menu: Menu; error: null }
  | { status: 'error'; menu: null; error: string };

let inflight: Promise<Menu> | null = null;

/**
 * O pré-renderizador embute o cardápio na página (#menu-data) para a hidratação
 * acontecer sem "piscar". Ele é usado como valor inicial e revalidado em seguida
 * com /cardapio.json — então editar o JSON continua refletindo sem rebuild.
 */
function readEmbedded(): Menu | null {
  if (typeof document === 'undefined') return null;
  const el = document.getElementById('menu-data');
  if (!el?.textContent) return null;
  try {
    return parseMenu(JSON.parse(el.textContent));
  } catch {
    return null;
  }
}
let cache: Menu | null = readEmbedded();
let revalidated = false;

function load(force = false): Promise<Menu> {
  if (cache && !force) return Promise.resolve(cache);
  if (inflight && !force) return inflight;
  inflight = fetch(MENU_URL, { cache: force ? 'reload' : 'no-cache' })
    .then((r) => {
      if (!r.ok) throw new Error(`Não foi possível carregar o cardápio (HTTP ${r.status}).`);
      return r.json();
    })
    .then((json) => {
      revalidated = true;
      return (cache = parseMenu(json));
    })
    .finally(() => {
      inflight = null;
    });
  return inflight;
}

export function useMenu() {
  const [state, setState] = useState<State>(() =>
    cache ? { status: 'ready', menu: cache, error: null } : { status: 'loading', menu: null, error: null },
  );

  const run = useCallback((force = false) => {
    if (!cache || force) setState({ status: 'loading', menu: null, error: null });
    load(force).then(
      (menu) => setState({ status: 'ready', menu, error: null }),
      (err: unknown) =>
        setState({
          status: 'error',
          menu: null,
          error: err instanceof Error ? err.message : 'Erro inesperado ao carregar o cardápio.',
        }),
    );
  }, []);

  useEffect(() => {
    if (cache && !revalidated) {
      // conteúdo embutido: atualiza em segundo plano, sem skeleton
      load(true).then(
        (menu) => setState({ status: 'ready', menu, error: null }),
        () => undefined,
      );
      return;
    }
    run();
  }, [run]);

  return { ...state, retry: () => run(true) };
}

/** Busca sem acento e sem diferenciar maiúsculas. */
export function normalize(text: string) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}
