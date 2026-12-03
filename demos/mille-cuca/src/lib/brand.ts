/** Dados públicos da loja (Instagram oficial @millecuca.hortolandia). Telefone não informado no material recebido. */
export const brand = {
  name: 'Mille Cuca Hortolândia',
  short: 'Mille Cuca',
  city: 'Hortolândia',
  slogan: 'Cookies, café, croissant e sanduíche',
  address: 'R. João Camilo de Camargo, 500, A',
  district: 'Hortolândia – SP, 13184-290',
  hours: [['Todos os dias', '9h às 18h30']] as [string, string][],
  opens: { days: [0, 1, 2, 3, 4, 5, 6], from: '09:00', to: '18:30' },
  phone: null as string | null,
  instagram: '@millecuca.hortolandia',
  instagramUrl: 'https://www.instagram.com/millecuca.hortolandia/',
  mapsQuery: 'Mille Cuca, R. João Camilo de Camargo, 500, Hortolândia - SP, 13184-290',
};
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brand.mapsQuery)}`;
export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(brand.mapsQuery)}&hl=pt-BR&z=16&output=embed`;
/** Contato direto: telefone quando houver; senão, o Instagram da loja. */
export const contactHref = brand.phone ? `tel:+55${brand.phone.replace(/\D/g, '')}` : brand.instagramUrl;
export const contactLabel = brand.phone ?? brand.instagram;
export function openNow(d = new Date()) {
  const br = new Date(d.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
  const m = br.getHours() * 60 + br.getMinutes();
  return brand.opens.days.includes(br.getDay()) && m >= 540 && m < 1110;
}
