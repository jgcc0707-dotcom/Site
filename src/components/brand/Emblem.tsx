/**
 * Emblema da Tramonti — monograma "T" emoldurado por um arco
 * (referência à boca do forno a lenha) e ramos de oliveira.
 * Desenho original, vetorial, herda a cor via currentColor.
 */
export function Emblem({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {/* arco do forno */}
      <path d="M12 50V30a20 20 0 0 1 40 0v20" />
      <path d="M17 50V31a15 15 0 0 1 30 0v19" opacity=".55" />
      <path d="M8 50h48" />
      {/* monograma */}
      <path d="M24 26h16M32 26v20" strokeWidth="1.8" strokeLinecap="square" />
      <path d="M29 46h6" strokeWidth="1.4" />
      {/* chamas */}
      <path d="M32 9c-1.6 2-1.6 3.6 0 5 1.6-1.4 1.6-3 0-5Z" fill="currentColor" stroke="none" />
      {/* ramos */}
      <path d="M6 44c2-6 3-10 2-16M58 44c-2-6-3-10-2-16" opacity=".7" />
      <path d="M7.4 38c-2-.6-3-1.8-3.4-3.4 1.8.2 3 1 3.4 3.4ZM7.8 33c-1.8-.8-2.6-2-2.8-3.6 1.8.4 2.8 1.4 2.8 3.6ZM56.6 38c2-.6 3-1.8 3.4-3.4-1.8.2-3 1-3.4 3.4ZM56.2 33c1.8-.8 2.6-2 2.8-3.6-1.8.4-2.8 1.4-2.8 3.6Z" fill="currentColor" stroke="none" opacity=".7" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="block font-display text-[1.3rem] font-normal leading-none tracking-[0.16em] text-cream">
        TRAMONTI
      </span>
      <span className="mt-1 block text-[0.56rem] font-semibold uppercase tracking-[0.5em] text-gold">
        Pizza <span aria-hidden>·</span> Delivery
      </span>
    </span>
  );
}
