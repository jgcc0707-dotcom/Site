import { Helmet } from 'react-helmet-async';
import { site } from '@/config/site';
import { imageUrl } from '@/components/ui/Picture';

interface SeoProps {
  title?: string;
  description?: string;
  path: string;
  /** Chave do manifesto de imagens ou caminho absoluto. */
  image?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noindex?: boolean;
}

export function Seo({ title, description = site.seo.description, path, image, jsonLd, noindex }: SeoProps) {
  const fullTitle = title ? site.seo.titleTemplate.replace('%s', title) : site.seo.defaultTitle;
  const url = `${site.url}${path === '/' ? '/' : path}`;
  const img = image ? (image.startsWith('/') ? image : imageUrl(image, 1200, 'webp')) : site.seo.ogImage;
  const ogImage = img.startsWith('http') ? img : `${site.url}${img}`;

  return (
    <Helmet prioritizeSeoTags>
      <html lang="pt-BR" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, follow" />}

      <meta property="og:type" content="website" />
      <meta property="og:locale" content={site.locale} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={`${site.name} — pizza assada no forno a lenha`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
}
