# Pousada Onda Carioca · site institucional (modelo de demonstração)

Arquivos: `index.html`, `img/` (AVIF + WebP), `sitemap.xml`, `robots.txt`, `SEO.md`. Tudo o que muda (contatos, quartos, fotos, textos, perguntas) fica no objeto `CONFIG`, no fim do arquivo.

## O que tem
- **Topo:** foto real em tela cheia, logotipo tipográfico original, menu com versão para celular e consulta rápida de datas.
- **Seções:** a casa, quartos (casal, triplo e família), estrutura, vistas, galeria, avaliações, arredores, reserva, localização e perguntas frequentes.
- **Reserva:** datas validadas, hóspedes limitados pela capacidade do quarto, opção de pet e observações. A mensagem vai pronta para o WhatsApp da pousada.
- **Funcionamento:** WhatsApp flutuante, galeria em tela cheia (setas, teclado e deslizar), SEO (JSON-LD LodgingBusiness), acessibilidade e animações que respeitam "reduzir movimento".

## Fontes dos dados (dezembro de 2026)
- **Fotos:** 34 das 74 do anúncio público da pousada no Booking.com, cada uma usada uma vez só. Ficaram de fora a foto com hóspedes e a que tem texto por cima. As fotos não foram ampliadas nem editadas com IA.
- **Anúncio do Booking (via ExploraAI):**
  - Nota 8,2 com 436 avaliações, e notas por categoria (localização 8,7 etc.).
  - Comodidades, check-in 14h, check-out 11h, aceita pets com possível custo extra.
  - Endereço (Rua das Bromélias, 141, CEP 28908-570) e distâncias.
- **Google:** nota 4,4 com 104 avaliações, informação de busca; conferir no perfil antes de publicar.
- **WhatsApp:** +55 22 99816-5037, do perfil WhatsApp Business da pousada (print enviado) e do Google.

## Confirmar com o proprietário antes de publicar
1. Autorização para usar nome, fotos e avaliações.
2. **Tipos de quarto:** nomes, capacidades e quantidades. Hoje seguem as fotos (casal, casal + solteiro, casal + beliche).
3. **Check-out:** um site de reservas diz 8h e o Booking diz 11h.
4. **Pets:** regras e taxa. Um site diz que não aceita; o Booking diz que aceita.
5. **Instagram:** usuário oficial, para incluir no rodapé.
6. **História da pousada:** o texto de "A casa" descreve só o que aparece no anúncio. Se o dono quiser, troque pela história real.
7. **Nome do bairro:** o anúncio diz "Cancela 02"; usei Tamoios.

## SEO
Veja `SEO.md`. Antes de publicar, troque o domínio de exemplo pelo real e preencha o ID do GA4 em `CONFIG.ga4`.

## Observações técnicas
- **Mapa:** é ilustrativo. A prévia não carrega mapas de outros sites. Na hospedagem final, dá para trocar por um iframe do Google Maps, se quiser.
- **Reserva:** o formulário não mostra disponibilidade em tempo real e avisa que a confirmação é feita pela equipe.
