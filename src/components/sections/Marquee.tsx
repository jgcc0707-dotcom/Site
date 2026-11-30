import { site } from '@/config/site';

/** Faixa contínua com os diferenciais — reforço de marca entre seções. */
export function Marquee() {
  const words = [...site.highlights, site.city, ...site.highlights, 'Delivery'];
  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {words.map((w, i) => (
        <li key={i} className="flex items-center whitespace-nowrap">
          <span className="px-6 font-display text-2xl italic text-cream sm:px-10 sm:text-[2rem]">{w}</span>
          <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" className="fill-gold">
            <path d="M5 0 10 5 5 10 0 5Z" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="relative overflow-hidden border-y border-gold/20 bg-wine py-5 sm:py-6">
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
