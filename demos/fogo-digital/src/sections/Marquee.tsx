const words = ['Sabor', 'Fogo', 'Experiência', 'Presidente Prudente', 'Peça agora', 'Reserve sua mesa'];

export function Marquee() {
  const row = (hidden = false) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {words.map((w) => (
        <li key={w} className="flex items-center">
          <span className="px-8 font-display text-4xl uppercase text-void sm:text-6xl">{w}</span>
          <span className="text-3xl text-void/60">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="overflow-hidden py-6">
    <div className="relative -mx-4 -rotate-2 overflow-hidden bg-gradient-to-r from-volt via-fire to-ember py-4 shadow-[0_0_60px_rgba(255,90,31,0.4)]">
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {row()}
        {row(true)}
      </div>
    </div>
    </div>
  );
}
