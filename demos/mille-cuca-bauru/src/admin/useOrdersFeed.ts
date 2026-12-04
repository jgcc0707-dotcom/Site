import { useCallback, useEffect, useRef, useState } from 'react';
import { repo } from '../data';
import type { Order, OrderStatus } from '../lib/types';

/** Alerta sonoro (Web Audio). O navegador só libera som depois de um clique — por isso o botão "Ativar som". */
let ctx: AudioContext | null = null;
function chime() {
  if (!ctx) return;
  const t = ctx.currentTime;
  [880, 1175, 1568].forEach((f, i) => {
    const o = ctx!.createOscillator();
    const g = ctx!.createGain();
    o.type = 'sine';
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t + i * 0.18);
    g.gain.exponentialRampToValueAtTime(0.35, t + i * 0.18 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.18 + 0.5);
    o.connect(g).connect(ctx!.destination);
    o.start(t + i * 0.18);
    o.stop(t + i * 0.18 + 0.55);
  });
}

export type Feed = ReturnType<typeof useOrdersFeed>;

/** Pedidos do dia em tempo real + alerta de pedidos novos. */
export function useOrdersFeed() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [live, setLive] = useState<'conectado' | 'reconectando'>('reconectando');
  const [fresh, setFresh] = useState<Set<string>>(new Set());
  const [sound, setSound] = useState(false);
  const soundRef = useRef(false);
  soundRef.current = sound;
  const repeat = useRef<number>();

  const since = () => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - 1); // ontem + hoje, para não perder pedidos da virada
    return d.toISOString();
  };
  const load = useCallback(async () => {
    try {
      setError('');
      setOrders(await repo.listOrders({ since: since() }));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const stop = repo.subscribeOrders(
      (o, kind) => {
        setOrders((xs) => [o, ...xs.filter((x) => x.id !== o.id)].sort((a, b) => b.created_at.localeCompare(a.created_at)));
        if (kind === 'insert') {
          setFresh((f) => new Set(f).add(o.id));
          if (soundRef.current) chime();
          if ('Notification' in window && Notification.permission === 'granted') new Notification(`Novo pedido nº ${o.number}`, { body: `${o.customer_name} · ${o.items?.length ?? ''} itens` });
        }
      },
      (s) => {
        setLive(s);
        if (s === 'conectado') load(); // ao reconectar, busca o que chegou enquanto estava fora
      },
    );
    return stop;
  }, [load]);

  const pending = orders.filter((o) => o.status === 'novo').length;

  // enquanto houver pedido novo sem resposta, repete o alerta a cada 20 s e pisca o título da aba
  useEffect(() => {
    window.clearInterval(repeat.current);
    document.title = pending ? `(${pending}) Novo pedido · Mille Cuca` : 'Painel · Mille Cuca';
    if (pending) repeat.current = window.setInterval(() => soundRef.current && chime(), 20000);
    return () => window.clearInterval(repeat.current);
  }, [pending]);

  const toggleSound = () => {
    if (!sound) {
      ctx = ctx ?? new AudioContext();
      ctx.resume();
      chime();
      if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission();
    }
    setSound(!sound);
  };

  const setStatus = async (id: string, status: OrderStatus, reason?: string) => {
    await repo.setStatus(id, status, reason);
    setFresh((f) => {
      const n = new Set(f);
      n.delete(id);
      return n;
    });
    setOrders((xs) => xs.map((x) => (x.id === id ? { ...x, status, refusal_reason: reason ?? x.refusal_reason, updated_at: new Date().toISOString() } : x)));
  };

  return { orders, loading, error, live, fresh, sound, toggleSound, pending, setStatus, reload: load };
}
