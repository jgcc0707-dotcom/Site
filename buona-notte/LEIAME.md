# Buona Notte Hostel — site de demonstração

Arquivo único `index.html` (HTML, CSS e JavaScript internos). As fotos ficam na pasta `img/`.

## Para editar
Tudo fica no objeto `CONFIG`, no começo do `<script>`: WhatsApp, endereço, links, quartos, comodidades, galeria, avaliações, distâncias e informações.

- **WhatsApp:** troque `'[NÚMERO DO WHATSAPP]'` pelo número com DDI e DDD, só números (ex.: `5511900000000`). Enquanto o placeholder estiver lá, os botões abrem o WhatsApp para a pessoa escolher o contato.
- A fachada do hostel mostra o telefone **(11) 94455-1971** na placa "Hospedagem". **Confirme com o proprietário** se esse é o WhatsApp antes de colocar.

## Fotos
Todas as fotos são reais, tiradas do anúncio oficial do hostel no Airbnb (propriedade 1516536548537579117). Nenhuma imagem é de banco de imagens ou feita com IA.

| Quarto do site | Anúncio de origem no Airbnb |
|---|---|
| Quarto Casal | "Quarto Duplo • Casal ou Solteiros" (1 cama de casal) |
| Econômico com beliche | "Quarto Econômico para 2 Pessoas" (1 beliche) |
| Econômico com duas camas | fotos do "Quarto Duplo • Casal ou Solteiros" montado com duas camas. O anúncio próprio do quarto de duas camas só tem foto de beliche. **Confirmar com o proprietário.** |
| Quarto Grupo | "Quarto para Grupos • Até 4 Pessoas" (cama queen + beliche) |

## De onde vêm as informações
- Tipos de quarto, camas, capacidade e banheiro compartilhado: anúncio do Airbnb.
- Entrada a partir das 14h (até 21h), saída até 12h, self check-in, documentos, animais, fumantes, crianças, estacionamento e atendimento: texto do anúncio oficial.
- Nota 4,92 e notas por categoria (limpeza 5,0; demais 4,9): página do Airbnb.
- Airbnb 4,92 com 169 avaliações: conferido no anúncio em dezembro de 2026.
- Google 5,0: conferido no Google Maps. O total de 206 avaliações veio do briefing; o Google não mostra a contagem sem login.
- Comentários de hóspedes: 12 trechos reais de avaliações públicas de 5 estrelas, 6 do Google Maps (gravação de tela enviada em 28/12/2026) e 6 do Airbnb, sem nomes de hóspedes, anfitriões ou funcionários. Ficam em `CONFIG.comentarios` como [texto, data, fonte]. "(…)" marca trecho cortado.
- Telefone oficial no Google Maps e na fachada: +55 11 94455-1971 (confirmar se é WhatsApp).
- Política de cancelamento: **pendente**, deixada para o proprietário preencher.
- Nenhum preço, depoimento ou nome de hóspede foi inventado.

## Antes de usar publicamente
É preciso ter a **autorização do proprietário** para usar o nome, as fotos e as avaliações. Depois de autorizado, tire a faixa "Modelo de demonstração".

## Teste
```
cd buona-notte && python3 -m http.server 8766
node testes/site.test.js
```
