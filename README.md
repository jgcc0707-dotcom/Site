# Alecrin Doces Gourmet — Cardápio Digital

Cardápio digital da **Alecrin Doces Gourmet** (bolos e doces artesanais · Presidente Prudente – SP · somente delivery), feito principalmente para celular e pronto para compartilhar pelo WhatsApp e pelo Instagram.

## Recursos

- **Sacola de pedidos**: o cliente adiciona produtos, escolhe tamanho/opção, quantidade e observação.
- **Pedido completo no WhatsApp**: itens, subtotal, nome, endereço, data desejada, pagamento e observações numa mensagem só.
- **Busca** que ignora acentos, com atalho “Perguntar pelo WhatsApp” quando não encontra nada.
- **Destaques da casa**: produtos com `selo` aparecem num carrossel.
- **Configurações da loja** (`horario`, `antecedencia`, `taxaEntrega`, `pedidoMinimo`, `formasPagamento`): só aparecem quando preenchidas.
- A sacola e os dados de entrega ficam salvos no aparelho do cliente.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O cardápio que os clientes veem |
| `cardapio.js` | **Os dados do cardápio**: produtos, preços, fotos, WhatsApp |
| `editor.html` | Página para preencher o cardápio por formulário, sem mexer em código |
| `img/` | Logo, fotos de capa e fotos dos produtos |

## Como preencher os produtos

**Opção 1: pelo editor (recomendado)**
1. Abra `editor.html` no navegador.
2. Preencha nome, descrição, tamanho/quantidade, preço e foto de cada produto.
3. Toque em **Pré-visualizar** para conferir.
4. Toque em **Baixar arquivo** e substitua o `cardapio.js` do site pelo arquivo baixado.
   As fotos enviadas pelo editor vão dentro do próprio arquivo.

**Opção 2: direto no `cardapio.js`.** Edite os campos `nome`, `descricao`, `tamanho`, `preco`, `selo` e `foto`.

Quando o cardápio estiver pronto, mude `modoModelo` para `false` (ou desmarque
“Mostrar espaços reservados” no editor). Assim, os espaços vazios somem e
as categorias sem produtos mostram o botão “Consultar pelo WhatsApp”.

## Publicar

É um site estático: basta hospedar a pasta, por exemplo no GitHub Pages
(Settings → Pages → branch). Depois, coloque o link na bio do Instagram e na mensagem automática do WhatsApp Business.

## Observações

- As fotos de capa das categorias (`img/*.jpg`) são fotos ilustrativas de banco de imagens (Unsplash, uso livre).
  O rodapé avisa: “Imagens meramente ilustrativas”. Troque-as por fotos reais da Alecrin quando quiser:
  basta manter o mesmo nome de arquivo.
- A logo (`img/logo-alecrin.png`) foi recortada do perfil do Instagram e está na versão de Natal, com o gorro.
  Para trocar por um arquivo original em alta resolução, substitua esse arquivo (PNG quadrado).
