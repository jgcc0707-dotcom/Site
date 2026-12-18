# Próxima fase — plataforma com backend e WhatsApp Business API

**Situação atual:** o site é estático. O pedido segue por um link `wa.me` com a mensagem pronta, e o cliente toca em enviar. Nenhuma automação do WhatsApp está ativa.

O "Atendimento" da página só mostra respostas fixas no próprio site. Ele não é um robô do WhatsApp.

Este documento descreve como evoluir sem refazer o front.

## Stack recomendada

- **Front:** Next.js 15 (App Router) + React + TypeScript + Tailwind. Os componentes são os mesmos blocos da página atual (Hero, Atendimento, Cardápio, Carrinho, Resumo, Avaliações, Contato).
- **Dados:** `cardapio.js` vira `data/cardapio.ts` tipado, ou uma tabela no Supabase/Postgres para a pizzaria editar preços num painel.
- **Backend:** rotas `app/api/*` (serverless na Vercel).
- **Segredos** só em variáveis de ambiente do servidor, nunca no código público:
  - `WHATSAPP_TOKEN`
  - `WHATSAPP_PHONE_ID`
  - `WHATSAPP_VERIFY_TOKEN`
  - `APP_SECRET`

```
app/
  page.tsx                 // página (mesmo layout do index.html)
  api/pedido/route.ts      // POST: valida o carrinho no servidor (recalcula preços), grava o pedido
  api/whatsapp/route.ts    // GET: verificação do webhook · POST: mensagens recebidas
lib/
  cardapio.ts              // dados + tipos
  precos.ts                // cálculo único (usado no front e no back)
  whatsapp.ts              // envio pela Cloud API (fetch para graph.facebook.com)
  fluxo.ts                 // máquina de estados do atendimento
```

## Regras de segurança

- O servidor **recalcula** o total a partir dos IDs e tamanhos; nunca confia no preço enviado pelo navegador.
- O webhook confere a assinatura `X-Hub-Signature-256` com `APP_SECRET`.
- Limite de requisições por IP na rota `/api/pedido`.
- Dados pessoais (nome, telefone, endereço) ficam guardados só pelo tempo necessário para o pedido (LGPD).

## Fluxo do atendimento automático (WhatsApp)

O fluxo é uma máquina de estados por número de cliente, guardada em Redis ou Postgres.

| Estado | Mensagem / ação |
|---|---|
| `inicio` | Fora do horário: envia `CONFIG.atendimento.foraHorario` e encerra. No horário: envia `boasVindas` e o menu 1–6. |
| `menu` | 1 Fazer um pedido → `pedido_categoria` · 2 Consultar o cardápio → link do site · 3 Horário · 4 Endereço + Maps · 5 Formas de pagamento · 6 Falar com atendente → `humano` |
| `pedido_categoria` | Lista interativa: Pizzas, Calzones, Moda da Casa, Doces, Porções, Sucos, Bebidas |
| `pedido_produto` | Lista de itens da categoria |
| `pedido_tamanho` | Botões P / M / G (com preço) |
| `pedido_adicional` | Borda: sem / mussarela / requeijão Scala / cheddar (+R$ 10 / 13 / 15) |
| `pedido_qtd_obs` | Quantidade e observação |
| `pedido_mais` | "Adicionar mais itens?" Sim volta a `pedido_categoria`; Não segue para `dados` |
| `dados` | Nome → entrega ou retirada (conforme confirmação) → endereço → pagamento → troco |
| `resumo` | Envia o resumo completo com o total e os botões **Confirmar** / **Alterar** |
| `enviado` | Envia `CONFIG.atendimento.confirmacao` e notifica a equipe. **O pedido fica com status "aguardando confirmação"**: só a equipe muda para "aceito". |
| `humano` | Pausa o robô para aquele cliente até a equipe encerrar o atendimento. |

**Importante:** nenhuma mensagem automática diz que o pedido foi aceito. Isso só acontece quando a pizzaria confirma.

## Requisitos para ativar a API oficial

1. Conta Meta Business verificada da pizzaria.
2. Número dedicado à API. O número do WhatsApp Business no celular deixa de funcionar no app quando migra para a API. Avaliar com o dono se usa outro número.
3. Modelos de mensagem aprovados pela Meta, para mensagens fora da janela de 24 h.
4. Custo por conversa conforme a tabela da Meta para o Brasil.
