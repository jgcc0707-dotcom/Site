import { Seo } from '@/components/Seo';
import { BrandIntro } from '@/components/sections/BrandIntro';
import { CinematicBreak } from '@/components/sections/CinematicBreak';
import { FeaturedMenu } from '@/components/sections/FeaturedMenu';
import { GalleryTeaser } from '@/components/sections/GalleryTeaser';
import { Hero } from '@/components/sections/Hero';
import { HowToOrder } from '@/components/sections/HowToOrder';
import { Marquee } from '@/components/sections/Marquee';
import { VisitUs } from '@/components/sections/VisitUs';
import { Faq } from '@/components/sections/Faq';
import { InstagramBand } from '@/components/sections/InstagramBand';
import { faqItems, faqSchema } from '@/data/faq';
import { useMenu } from '@/modules/menu/useMenu';
import { restaurantSchema } from '@/lib/schema';

export default function HomePage() {
  const { menu } = useMenu();
  const faq = faqItems({ halfEnabled: !!menu?.halfAndHalf?.enabled, halfPricing: menu?.halfAndHalf?.pricing ?? 'maior' });
  return (
    <>
      <Seo path="/" image="hero-forno-a-lenha" jsonLd={[restaurantSchema(), faqSchema(faq)]} />
      <Hero />
      <Marquee />
      <BrandIntro />
      <FeaturedMenu />
      <CinematicBreak />
      <HowToOrder />
      <GalleryTeaser />
      <InstagramBand />
      <Faq items={faq} />
      <VisitUs />
    </>
  );
}
