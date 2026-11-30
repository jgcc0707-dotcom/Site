import { Seo } from '@/components/Seo';
import { LogoBadge } from '@/components/brand/Emblem';
import { ButtonLink } from '@/components/ui/Button';

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Página não encontrada" path="/404" noindex />
      <section className="grain flex min-h-[100svh] flex-col items-center justify-center bg-ink px-6 pt-20 text-center">
        <LogoBadge className="h-32 w-auto" showPhone={false} />
        <p className="mt-10 font-display text-[7rem] italic leading-none text-flame/30 sm:text-[10rem]">404</p>
        <h1 className="mt-2 font-display text-4xl text-cream sm:text-5xl">Esta página saiu do forno antes da hora.</h1>
        <p className="mt-5 max-w-md text-cream/60">O endereço pode ter mudado. Que tal voltar ao início ou ir direto ao cardápio?</p>
        <div className="mt-10 flex flex-col gap-3 min-[460px]:flex-row">
          <ButtonLink to="/cardapio">Ver cardápio</ButtonLink>
          <ButtonLink to="/" variant="outline">
            Página inicial
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
