# Site — Du Bronca Bar e Barbearia

Site estático de uma página (HTML, CSS e JavaScript, sem dependências e sem build).
Pode ser publicado em qualquer hospedagem estática: Vercel, Netlify, GitHub Pages ou servidor comum.

## Estrutura

```
dubronca/
├── index.html              conteúdo, SEO e dados estruturados (schema.org)
├── assets/css/styles.css   identidade visual e layout responsivo
├── assets/js/config.js     ← DADOS EDITÁVEIS: preços, profissionais, depoimentos, contatos
├── assets/js/main.js       menu, animações, galeria, agendamento via WhatsApp, mapa
├── assets/img/             fotos (WebP), logo, imagem de compartilhamento
├── assets/fonts/           fontes locais (Oswald, Cormorant Garamond, Manrope — licença OFL)
├── robots.txt, sitemap.xml, site.webmanifest, favicon.png
```

## Antes de publicar (pendências)

1. **Fotos reais.** As fotos atuais são provisórias (banco de imagens Unsplash, uso livre).
   Substitua mantendo o mesmo nome de arquivo em `assets/img/`:
   - `hero.webp` — foto principal (fachada ou salão, horizontal)
   - `ambiente-1/2/3.webp` — ambiente da barbearia (seção Sobre)
   - `servico-*.webp` — uma foto por serviço
   - `galeria-01` a `galeria-10.webp` — cortes feitos na Du Bronca
   - `agendamento.webp` — fundo da seção de agendamento
   Formato recomendado: WebP, 1200–2400 px no lado maior.
2. **Logo.** `logo-dubronca.png` foi recortado de um print do Instagram. Troque pelo arquivo original em alta resolução.
3. **Preços.** Preencha `preco` em `assets/js/config.js`. Vazio = aparece "Consulte".
4. **Profissionais e depoimentos.** Preencha as listas em `config.js` só com dados reais.
   Vazias, o site mostra links para o Instagram e para as avaliações do Google.
5. **Domínio.** Troque `SEU-DOMINIO` em `index.html`, `robots.txt` e `sitemap.xml` pelo endereço real.
6. **Google.** Cadastre o site no Perfil da Empresa no Google e no Google Search Console.

## Agendamento

O formulário não reserva horário: ele monta uma mensagem com serviço, dia, horário e nome
e abre o WhatsApp oficial (55 21 98154-7391). A confirmação é sempre feita pela barbearia.
Domingos ficam bloqueados e os horários sugeridos seguem `horarios` em `config.js`.
