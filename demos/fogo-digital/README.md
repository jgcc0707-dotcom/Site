# Fogo Digital — demonstração de site para restaurante

Site imersivo para restaurante em Presidente Prudente – SP: tudo reage ao mouse e ao dedo.

- **3D no hero** (React Three Fiber): núcleo incandescente que inclina com o ponteiro + brasas subindo. Carrega só depois da página, pausa fora da tela, menos partículas no celular.
- **Tilt 3D** com reflexo de luz em cards e fotos (mouse e toque).
- **Parallax**, **storytelling fixo** no "Sobre", **galeria horizontal** guiada pela rolagem (arrastável no celular) com lightbox.
- **Cardápio** com filtros animados; cada prato abre o WhatsApp com o nome do prato.
- **Carrossel 3D** de depoimentos (ilustrativos), botões magnéticos, cursor com brilho, marquee, contadores.
- **Movimento reduzido** respeitado: sem 3D, parallax e tilt.

## Dados (todos placeholders)
- `src/config/restaurant.ts` — nome, endereço, telefone, WhatsApp, Instagram, horários, mapa.
- `src/data/menu.ts` — cardápio, galeria e depoimentos ilustrativos.

## Comandos
```bash
npm install
npm run dev
npm run build
```
Fotos: Unsplash (licença gratuita para uso comercial).
