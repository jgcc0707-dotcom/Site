import { brand } from '../data/lafratelli';

/** Bandeira italiana — assinatura do logotipo La Fratelli. */
export function Flag({ className = 'h-[6px] w-8' }: { className?: string }) {
  return (
    <span aria-hidden className={`flex overflow-hidden ${className}`}>
      <span className="flex-1 bg-bandeira-verde" />
      <span className="flex-1 bg-bandeira-branco" />
      <span className="flex-1 bg-bandeira-vermelho" />
    </span>
  );
}

/** Logotipo oficial (bandeira + LA FRATELLI + Pizzaria Express), na posição do logo do modelo. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none text-white ${className}`}>
      <Flag className="mb-1.5 h-[5px] w-8" />
      <span className="font-serif text-[1.35rem] font-bold uppercase tracking-[0.06em]">{brand.name}</span>
      <span className="mt-0.5 flex items-center gap-2 font-script text-[1rem] text-mel">
        <span aria-hidden className="h-px w-3 bg-mel/60" />
        {brand.tagline}
        <span aria-hidden className="h-px w-3 bg-mel/60" />
      </span>
    </span>
  );
}

/** Título de seção no padrão do modelo: primeira parte branca, destaque em amarelo. */
export function SectionTitle({ a, b, id }: { a: string; b: string; id?: string }) {
  return (
    <h2 id={id} className="title text-[clamp(1.6rem,3vw,2.1rem)]">
      {a} <span className="text-mel">{b}</span>
    </h2>
  );
}
