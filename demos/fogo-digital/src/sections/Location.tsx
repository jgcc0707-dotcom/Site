import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { useState } from 'react';
import { restaurant } from '../config/restaurant';
import { FireTitle, Hud } from '../components/Hud';
import { Tilt } from '../components/Tilt';

export function Location() {
  const [map, setMap] = useState(false);
  return (
    <section id="local" className="relative scroll-mt-24 py-28 sm:py-36" aria-labelledby="local-titulo">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <Hud n={5} label="Localização" />
          <FireTitle className="mt-5 text-[clamp(2.4rem,6.5vw,5rem)]">
            <span id="local-titulo">
              Seu próximo prato favorito está aqui em <span className="text-fire-gradient">{restaurant.city}.</span>
            </span>
          </FireTitle>
          <ul className="mt-10 space-y-5 text-bone/85">
            <li className="flex gap-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-fire" />
              {restaurant.address}
            </li>
            <li className="flex gap-4">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-fire" />
              <a href={restaurant.phone.href} className="hover:text-volt">
                {restaurant.phone.display}
              </a>
            </li>
          </ul>
          <div className="mt-8 rounded-2xl border border-white/10 bg-steel/60 p-6">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-volt">
              <Clock className="h-4 w-4" /> Horários (demonstrativos)
            </p>
            <table className="mt-4 w-full text-sm">
              <tbody className="divide-y divide-white/10">
                {restaurant.hours.map((h) => (
                  <tr key={h.days}>
                    <th scope="row" className="py-2.5 text-left font-medium text-bone/80">{h.days}</th>
                    <td className="py-2.5 text-right font-mono tabular-nums text-bone">{h.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <a
            href={restaurant.maps.directions}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-gradient-to-r from-fire to-ember px-8 font-bold uppercase tracking-wider text-void shadow-[0_0_40px_rgba(255,90,31,0.45)] transition hover:shadow-[0_0_60px_rgba(255,90,31,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
          >
            <Navigation className="h-5 w-5" /> Como chegar
          </a>
        </div>
        <Tilt max={6} className="min-h-[24rem]">
          <div className="relative h-full min-h-[24rem] overflow-hidden rounded-3xl ring-1 ring-fire/30 shadow-[0_0_80px_rgba(255,90,31,0.2)]">
            {map ? (
              <iframe
                title={`Mapa de ${restaurant.city}`}
                src={restaurant.maps.embed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full [filter:invert(0.9)_hue-rotate(180deg)_saturate(0.7)]"
              />
            ) : (
              <button type="button" onClick={() => setMap(true)} className="grid-lines group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-night text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-volt">
                <span className="relative grid h-20 w-20 place-items-center">
                  <span className="absolute inset-0 animate-pulsering rounded-full bg-fire/40 motion-reduce:animate-none" />
                  <span className="relative grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-fire to-ember text-void">
                    <MapPin className="h-7 w-7" />
                  </span>
                </span>
                <span className="font-display text-3xl uppercase text-bone">{restaurant.city}, {restaurant.state}</span>
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-volt">Toque para abrir o mapa</span>
              </button>
            )}
          </div>
        </Tilt>
      </div>
    </section>
  );
}
