import { Seo } from '@/components/Seo';
import { BrandIntro } from '@/components/sections/BrandIntro';
import { CinematicBreak } from '@/components/sections/CinematicBreak';
import { FeaturedMenu } from '@/components/sections/FeaturedMenu';
import { GalleryTeaser } from '@/components/sections/GalleryTeaser';
import { Hero } from '@/components/sections/Hero';
import { HowToOrder } from '@/components/sections/HowToOrder';
import { Marquee } from '@/components/sections/Marquee';
import { VisitUs } from '@/components/sections/VisitUs';
import { restaurantSchema } from '@/lib/schema';

export default function HomePage() {
  return (
    <>
      <Seo path="/" image="hero-forno-a-lenha" jsonLd={restaurantSchema()} />
      <Hero />
      <Marquee />
      <BrandIntro />
      <FeaturedMenu />
      <CinematicBreak />
      <HowToOrder />
      <GalleryTeaser />
      <VisitUs />
    </>
  );
}
