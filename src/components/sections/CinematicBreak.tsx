import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Picture } from '@/components/ui/Picture';
import { Embers } from '@/components/brand/Embers';
import { Ornament } from '@/components/ui/Section';

/** Pausa cinematográfica de tela cheia, com leve parallax. */
export function CinematicBreak({
  image = 'fatia-vapor',
  alt = 'Fatia de pizza recém-saída do forno, ainda soltando vapor',
  quote = 'Do fogo da lenha direto para a sua mesa.',
}: {
  image?: string;
  alt?: string;
  quote?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-12%', '12%']);

  return (
    <section ref={ref} className="relative isolate flex min-h-[78svh] items-center overflow-hidden lg:min-h-[92vh]">
      <motion.div style={{ y }} className="absolute -inset-y-[14%] inset-x-0 -z-10">
        <Picture src={image} alt={alt} fill sizes="100vw" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/40" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(17,17,17,0.85)_75%)]" />
      <Embers density={0.6} className="pointer-events-none absolute inset-0 -z-10 h-full w-full mix-blend-screen" />
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Ornament />
        <motion.blockquote
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 text-balance font-display text-[2.2rem] font-normal italic leading-[1.1] text-cream sm:text-5xl lg:text-[4.2rem]"
        >
          {quote}
        </motion.blockquote>
        <Ornament className="mt-10" />
      </div>
    </section>
  );
}
