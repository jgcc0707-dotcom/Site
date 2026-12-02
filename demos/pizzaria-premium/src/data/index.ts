import { localRepo } from './localRepo';
import type { Repo } from './repo';
import { createSupabaseRepo } from './supabaseRepo';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/** Com VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY definidos, usa o Supabase; senão, o modo local. */
export const repo: Repo = url && key ? createSupabaseRepo(url, key) : localRepo;
