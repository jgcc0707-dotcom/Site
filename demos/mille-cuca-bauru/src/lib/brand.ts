/** Dados públicos da loja (Instagram oficial @millecuca.bauru). */
export const brand = {
  name: 'Mille Cuca Bauru',
  short: 'Mille Cuca',
  slogan: 'Cookies, croissants, café e alegria',
  address: 'R. Vivaldo Guimarães, 14-47',
  district: 'Vila Universitária, Bauru – SP',
  hours: [['Segunda a sábado', '9h às 18h30'], ['Domingo', 'Fechado']] as [string, string][],
  opens: { days: [1, 2, 3, 4, 5, 6], from: '09:00', to: '18:30' },
  phone: '(14) 93085-5007',
  instagram: '@millecuca.bauru',
  instagramUrl: 'https://www.instagram.com/millecuca.bauru/',
  mapsQuery: 'Mille Cuca Bauru, R. Vivaldo Guimarães, 14-47, Vila Universitária, Bauru - SP',
};
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brand.mapsQuery)}`;
export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(brand.mapsQuery)}&hl=pt-BR&z=16&output=embed`;
export const telHref = 'tel:+5514930855007';
export function openNow(d = new Date()) {
  const br = new Date(d.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
  const m = br.getHours() * 60 + br.getMinutes();
  return brand.opens.days.includes(br.getDay()) && m >= 540 && m < 1110;
}
