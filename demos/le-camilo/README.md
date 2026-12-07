# Lê Camilo – Design e Micropigmentação

Site estático (HTML, CSS e JS puros). Para editar dados, use `config.js`: contatos, horários, serviços, preços e galeria.

## Fontes das informações
- Briefing do cliente: textos, serviços e WhatsApp.
- Arte de serviços: preços. Os 8 valores estão iguais aos da arte.
- Perfil do Instagram @lecamilomicro (captura de 07/12/2026): 960 publicações, 1.600 seguidores e a frase “Prazer, eu sou a Alessandra…”.
- Perfil comercial do WhatsApp: horários, Pix e estacionamento na rua.
- Google (capturas de 07/12/2026): nota 5,0, 66 avaliações e 5 comentários copiados sem edição.

## Imagens
- `img/hero-*.webp`: recorte da arte de divulgação, ampliado com Real-ESRGAN. Marcada como ilustrativa no site.
- `img/alessandra.webp`, `img/res1.webp`, `img/res2.webp`: recortes de publicações reais do Instagram, ampliados. Convém substituir pelos arquivos originais em alta resolução.

## Pendências com a cliente
- Horário de segunda-feira: o briefing diz "não informado". A captura do WhatsApp feita numa segunda (07/12/2026) mostra "Aberta agora 09:00–18:00". Se confirmar, troque `1: 'nao-informado'` por `1: ['09:00', '18:00']` em `config.js`.
- Link do Facebook: preencha `facebookUrl` em `config.js` para virar link.
- Endereço: não informado. O site diz só "Região central da cidade".
- Fotos originais dos trabalhos, para ampliar a galeria.
- Logotipo em vetor: o do site é uma recriação tipográfica.

## Pré-visualização
`preview.html` é gerado a partir de `index.html`, sem as metas de charset e viewport.
