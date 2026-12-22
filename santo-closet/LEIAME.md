# Santo Closet — Site / catálogo de moda feminina

Site estático (HTML, CSS e JS puros), feito primeiro para celular, no estilo de loja online: grade de peças, categorias, filtro por tamanho, busca, favoritos e sacola. A reserva é enviada pronta para o WhatsApp da loja, (18) 99728-5887.

## Arquivos
- `index.html`: página, estilos e lógica.
- `produtos.js`: **todos os dados**. É o único arquivo a editar para cadastrar peças, preços, tamanhos, fotos e contatos.
- `img/`: logo (extraído da foto de perfil do WhatsApp), ícone e imagem de compartilhamento (og.jpg).
- `testes/sacola.test.js`: teste de filtros, sacola, validação, mensagem e layout.

## Origem dos dados
- **WhatsApp Business:** nome, número, "Loja de roupas" e horário de 09:00 às 18:00.
- **Instagram @osantocloset:**
  - bio: "Peças selecionadas com todo carinho, tamanhos do 38 ao 44";
  - endereço e telefones;
  - regra da compra online: "reserva somente mediante pagamento".
- **Google Maps:**
  - nota 4,7;
  - "Loja de moda feminina";
  - Sala 03 e CEP 19010-020;
  - "Empresa de empreendedoras" e "acolhe a comunidade LGBTQ+".

## Como cadastrar as peças reais
1. Coloque as fotos em `img/pecas/`, de preferência em .webp, na proporção 3:4 (vertical).
2. Em `produtos.js`, apague as peças com `exemplo: true` e cadastre as reais, com nome, categoria, preço, tamanhos, foto e descrição.
3. Mude `previa: true` para `previa: false`, para tirar o aviso de prévia.
4. Sem preço (`preco: null`), a peça aparece como "Consulte o preço".

## A confirmar com a loja
1. **Autorização** para usar nome e logo antes de divulgar.
2. **Fotos, nomes, preços e tamanhos** das peças. Hoje o site mostra 6 **modelos exemplo**, fotos de banco de imagens marcadas "Modelo exemplo".
3. **Dias de funcionamento:** só se sabe "9h às 18h", sem os dias da semana, e não se sabe se abre no sábado.
4. **Formas de pagamento e entrega:** se faz entrega, onde atende e qual a taxa.
5. **Qual WhatsApp recebe os pedidos.** O site usa o (18) 99728-5887, o mesmo do link do Instagram. Os outros dois números aparecem como telefones.
6. **Categorias** (vestidos, conjuntos, blusas, calças, saias, jaquetas): ajustar ao que a loja realmente vende.

## Rodar e testar
```
python3 -m http.server 8768   # dentro desta pasta
node testes/sacola.test.js
```

## Fotos de modelos exemplo
Imagens gratuitas do Pexels (licença Pexels: uso comercial permitido, sem obrigação de crédito), em `img/exemplos/`. São meramente ilustrativas e devem ser trocadas pelas fotos reais da loja.
- vestido-tule: pexels.com/photo/18079527 (Sergio Arreola)
- vestido-poa: pexels.com/photo/3968443 (Anna Kanifatova)
- conjunto-jeans: pexels.com/photo/27240490 (Jos Peñarán)
- jaqueta-jeans: pexels.com/photo/1130625 (Vinicius Wiesehofer)
- blusa-babados: pexels.com/photo/15134001
- saia-longa: pexels.com/photo/12454040
