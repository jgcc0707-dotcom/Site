# Hostel Welcome SP — site institucional

Página estática (`index.html`), sem dependências. Para testar: `python3 -m http.server 8769` e `node testes/site.test.js`.

## Fontes dos dados
- **Booking.com** (consultado em 30/12/2026): nota 8,3 "Muito bom" com 158 avaliações, notas por categoria, acomodações, comodidades, check-in 15:00–21:30 e check-out até 12:00, perguntas e respostas, distâncias e trechos de avaliações (nomes omitidos).
- **WhatsApp Business**: horário 08:00–21:30, descrição oficial, Pix, sem estacionamento, endereço e catálogo de mensalista.
- **Instagram / Facebook**: "450 m do Aeroporto de Congonhas", "500 m – 5 min de caminhada", pet friendly.
- **Fotos**: as 45 fotos do anúncio no Booking (vídeo do celular). Recortadas só para tirar as setas e o contador, com ajuste de brilho. Sem IA. Fotos com texto, pessoas ou mapa foram descartadas.

## Confirmar com o hostel antes de publicar
1. **Autorização** para usar nome, logo, fotos e avaliações.
2. **Distância de Congonhas**: o hostel fala em 450 m e 500 m; o Booking calcula 900 m (11 min a pé). O site mostra as duas, com a fonte.
3. **Bairro**: o Booking diz Campo Belo; o WhatsApp diz Santo Amaro.
4. **Link do Facebook**: não foi possível confirmar; o botão aponta para o Linktree. Coloque o link em `CONFIG.facebook` no script.
5. **Café da manhã**: o Facebook usa a categoria "Hospedagem com café da manhã", mas o Booking não confirma. O site não promete café.
6. **Transfer**: o Booking cita serviço de transfer; o site não menciona.
7. **Fotos da Casa de 1 Quarto**: não estavam na galeria principal (o card aparece sem foto).
8. **Valores** de diária e mensalista.
9. **Domínio**: `hostelwelcomesp.com.br` é um exemplo (canonical, OG, sitemap e robots).

## SEO
Title/description com "hostel perto do Aeroporto de Congonhas", "hospedagem em Congonhas", "hostel em São Paulo" e "hospedagem econômica em São Paulo"; JSON-LD Hostel + FAQPage; Open Graph; sitemap com imagens; robots. Para o GA4 preencha `CONFIG.ga4` e inclua a tag do Google (evento `generate_lead`). No Search Console: verifique o domínio e envie `sitemap.xml`.
