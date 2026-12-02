/**
 * Marca La Fratelli Pizza, redesenhada em vetor a partir do selo do Instagram
 * (@lafratelli.pizza): letreiro creme em serifada pesada e arredondada,
 * "PIZZA" em contorno e a ilustração de pizza em traço.
 * Para usar o arquivo original do logotipo, substitua <LogoBadge> por um <img>.
 */

/** Pizza em traço com a fatia levantada, como no selo. */
export function PizzaLine({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="30" cy="32" rx="26" ry="12" />
      <ellipse cx="30" cy="32" rx="21" ry="9" />
      <path d="M30 32 9 30M30 32l10 8.5M30 32l-14 8M30 32l22-3" />
      <circle cx="20" cy="35" r="2" />
      <circle cx="36" cy="35" r="2" />
      <circle cx="24" cy="28" r="1.6" />
      {/* fatia levantada */}
      <path d="M33 25 45 4c5 2 9 6 11 11L33 25Z" />
      <path d="M45 4c5 2 9 6 11 11" strokeWidth="3.2" />
      <circle cx="47" cy="13" r="1.8" />
    </svg>
  );
}

/** Letreiro horizontal para o cabeçalho e o rodapé. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-end gap-1 text-creme ${className}`}>
      <span className="flex flex-col font-display font-black uppercase leading-[0.86] [font-variation-settings:'SOFT'_100,'WONK'_0]">
        <span className="text-[0.95rem]">La</span>
        <span className="text-[1.45rem] tracking-[0.01em]">Fratelli</span>
        <span className="text-outline text-[1.15rem] tracking-[0.06em]">Pizza</span>
      </span>
      <PizzaLine className="mb-[1.35rem] h-7 w-9 text-creme/85" />
    </span>
  );
}

/** Selo redondo vinho, como a foto de perfil do Instagram. */
export function LogoBadge({ className = 'h-32 w-32' }: { className?: string }) {
  return (
    <span role="img" aria-label="La Fratelli Pizza" className={`relative grid place-items-center rounded-full bg-vinho-selo text-creme shadow-[inset_0_0_0_3px_rgba(247,232,208,0.12)] ${className}`}>
      <span className="flex flex-col font-display font-black uppercase leading-[0.86] [font-variation-settings:'SOFT'_100,'WONK'_0]">
        <span className="flex items-end justify-between">
          <span className="text-[0.8rem]">La</span>
          <PizzaLine className="-mb-0.5 h-6 w-8 text-creme/85" />
        </span>
        <span className="text-[1.2rem]">Fratelli</span>
        <span className="text-outline text-[0.98rem] tracking-[0.06em]">Pizza</span>
      </span>
    </span>
  );
}

/** Título de seção no padrão do modelo: primeira parte creme, destaque em dourado. */
export function SectionTitle({ a, b, id }: { a: string; b: string; id?: string }) {
  return (
    <h2 id={id} className="title text-[clamp(1.6rem,3vw,2.2rem)]">
      {a} <span className="text-ouro">{b}</span>
    </h2>
  );
}
