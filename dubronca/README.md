# Site — Du Bronca Bar e Barbearia

Site estático de uma página: HTML, CSS e JavaScript puros, sem framework e sem etapa de build.
Pode ser publicado em qualquer hospedagem estática (Vercel, Netlify, GitHub Pages ou servidor comum).

Carregamento inicial ≈ 120 KB (HTML + CSS + JS + fontes + foto principal). Fotos abaixo da dobra
carregam sob demanda e o mapa do Google só é carregado quando o visitante clica em "Ver mapa".

## Estrutura

```
dubronca/
├── index.html        conteúdo, SEO, dados estruturados (schema.org) e serviços
├── css/style.css     identidade visual e layout responsivo
├── js/main.js        menu, animações, galeria, agendamento via WhatsApp, mapa
├── img/              fotos em WebP (2 tamanhos cada), logo e ícones
├── fonts/            Cormorant Garamond e Manrope (licença OFL)
├── robots.txt, sitemap.xml, site.webmanifest, favicon.png
```

## Fotos

- **Reais da Du Bronca** (perfil da empresa no Google Maps): `fachada-*.webp` e `ambiente-bar-*.webp`.
- **Provisórias** (Unsplash, licença livre para uso comercial): `hero-*`, `servico-*` e `galeria-*`.
  Para trocar por fotos da casa, mantenha o mesmo nome de arquivo e proporção parecida.

## Antes de publicar

1. **Preços** — em `index.html`, troque "Sob consulta" em cada `<span class="price">`.
2. **Equipe** — em `index.html`, seção `#equipe`, preencha nome, especialidades, texto e foto (instruções no comentário).
3. **Depoimentos** — seção `#avaliacoes`. Os dois atuais são trechos reais de avaliações no Google; adicione outros só com autorização.
4. **Nota do Google** — "4,6 · 274 avaliações" foi lida em dezembro de 2026; atualize quando mudar.
5. **Domínio** — troque `SEU-DOMINIO.com.br` em `index.html`, `robots.txt` e `sitemap.xml`.
6. **Logo** — `img/logo-256.*` foi recortado de um print do Instagram. Se possível, troque pelo arquivo original.

## Agendamento

O formulário não reserva horário: monta uma mensagem com nome, serviço, dia e horário e abre o
WhatsApp oficial (55 21 98154-7391). A confirmação é sempre feita pela barbearia.
Domingo fica bloqueado; os horários seguem `HOURS` em `js/main.js` (seg–sex 9h–21h, sáb 9h–20h).
Os serviços do formulário são lidos automaticamente dos cards da seção Serviços.
