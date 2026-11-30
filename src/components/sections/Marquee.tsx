import { site } from '@/config/site';
import { Tricolor } from '@/components/brand/Emblem';

/** Faixa contínua com os diferenciais — reforço de marca entre seções. */
export function Marquee() {
  const words = [...site.highlights, site.city, ...site.highlights, 'Pizza Delivery'];
  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {words.map((w, i) => (
        <li key={i} className="flex items-center whitespace-nowrap">
          <span className="px-6 font-display text-2xl italic text-cream sm:px-10 sm:text-[2rem]">{w}</span>
          <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" className="fill-flame">
            <path d="M5 0 10 5 5 10 0 5Z" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="relative overflow-hidden bg-brand py-5 sm:py-6">
      <Tricolor className="absolute inset-x-0 bottom-0 h-1" />
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
