/** Selo La Fratelli Pizza (vetor a partir da foto de perfil do Instagram). Troque por <img> com o arquivo oficial. */
function PizzaLine({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="30" cy="32" rx="26" ry="12" />
      <ellipse cx="30" cy="32" rx="21" ry="9" />
      <path d="M30 32 9 30M30 32l10 8.5M30 32l-14 8M30 32l22-3" />
      <circle cx="20" cy="35" r="2" />
      <circle cx="36" cy="35" r="2" />
      <path d="M33 25 45 4c5 2 9 6 11 11L33 25Z" />
      <path d="M45 4c5 2 9 6 11 11" strokeWidth="3.2" />
    </svg>
  );
}

export function Selo({ className = 'h-20 w-20', mini = false }: { className?: string; mini?: boolean }) {
  return (
    <span role="img" aria-label="La Fratelli Pizza" className={`grid shrink-0 place-items-center rounded-full bg-vinho text-creme ring-4 ring-white ${className}`}>
      {mini ? (
        <span className="marca font-marca text-[0.7rem] font-black uppercase leading-none">LF</span>
      ) : (
      <span className="marca flex flex-col font-marca font-black uppercase leading-[0.86]">
        <span className="flex items-end justify-between">
          <span className="text-[0.55rem]">La</span>
          <PizzaLine className="h-4 w-5 opacity-85" />
        </span>
        <span className="text-[0.82rem]">Fratelli</span>
        <span className="text-outline text-[0.66rem] tracking-[0.06em]">Pizza</span>
      </span>
      )}
    </span>
  );
}
