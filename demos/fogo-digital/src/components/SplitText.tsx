import { motion } from 'framer-motion';
import { useMotionOK } from '../hooks/useMotionOK';

/** Revelação letra por letra (as palavras não quebram no meio). */
export function SplitText({ text, className = '', delay = 0, inView = false }: { text: string; className?: string; delay?: number; inView?: boolean }) {
  const ok = useMotionOK();
  if (!ok) return <span className={className}>{text}</span>;
  let i = 0;
  const anim = { opacity: 1, y: '0%', rotateX: 0, filter: 'blur(0px)' };
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((word, w) => (
        <span key={w} aria-hidden className="inline-block whitespace-nowrap [perspective:600px]">
          {word.split('').map((ch) => {
            const d = delay + i++ * 0.035;
            return (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: '60%', rotateX: -80, filter: 'blur(8px)' }}
                {...(inView ? { whileInView: anim, viewport: { once: true, margin: '-10%' } } : { animate: anim })}
                transition={{ duration: 0.7, delay: d, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {ch}
              </motion.span>
            );
          })}
          {w < text.split(' ').length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}
