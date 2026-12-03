# Mille Cuca Hortolândia · site + pedidos online

Site institucional com cardápio, carrinho e **pedido online sem WhatsApp**. O pedido vai para o banco de dados (Supabase) e aparece **na hora** no painel da loja, com alerta sonoro e visual.

- **Cliente:** escolhe os produtos, informa nome e telefone e confirma. Recebe o **número do pedido** e uma página de acompanhamento que mostra o status real. O status começa como “Aguardando a loja confirmar”; o site nunca diz que o pedido foi aceito antes de a loja aceitar no painel.
- **Loja (`/#/admin`):**
  - Login.
  - Pedidos em tempo real, com som repetido enquanto houver pedido sem resposta, notificação do navegador e contador na aba.
  - Status: aceitar/recusar (com motivo), em preparação, pronto, saiu para entrega, finalizar.
  - Histórico com busca, filtro por período e faturamento.
  - Produtos: preço, foto, descrição, disponível/esgotado, ocultar, criar.
  - Loja: pausar pedidos, retirada/entrega, taxa, formas de pagamento, e-mail de aviso.

## Dados
- **Vêm do Instagram ou do PDF:** endereço, horário, telefone e @.
- **Preços reais (PDF):** cookies Mille Kat, Tradicional, Chocolate, Duolate, Zero a Cem, Tri Choqui, Nutella, Doce de Leite e Marsh.
- **Itens com preço marcado com \* no PDF (inventados):** aparecem como **“Preço a confirmar”** e **não podem ser pedidos** até a loja cadastrar o preço no painel.
- **Fotos:** todas ilustrativas (marcadas como tal). Troque pelas fotos reais no painel.

## Segurança
- RLS em todas as tabelas. Visitantes só leem o cardápio. Pedidos entram apenas pela função `place_order`, que:
  - recalcula preços no servidor;
  - bloqueia itens esgotados ou sem preço;
  - evita duplicidade (chave de idempotência);
  - limita a 5 pedidos por telefone a cada 10 min.
- O cliente só consulta o próprio pedido (id + token secreto). Status só muda por admin e em transições válidas.
- No front vai apenas a chave **anon**. A `service_role` fica só na Edge Function.

## Colocar no ar
1. Crie um projeto em supabase.com. No **SQL Editor**, rode `supabase/schema.sql` e depois `supabase/seed.sql`.
2. **Authentication → Users → Add user:** crie o login da loja (e-mail + senha). Depois rode o trecho do fim do `schema.sql` que insere esse usuário em `admins`.
3. Em **Authentication → Providers → Email**, desative “Allow new users to sign up”.
4. Copie `.env.example` para `.env` e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` (Project Settings → API).
5. `npm install && npm run build` e publique a pasta `dist` (Vercel, Netlify, Cloudflare Pages…). Em hospedagem sem reescrita de rotas, use `VITE_HASH_ROUTER=true`.
6. **E-mail de aviso (opcional):**
   - `supabase functions deploy notify-order --no-verify-jwt`
   - `supabase secrets set RESEND_API_KEY=... WEBHOOK_SECRET=... MAIL_FROM="Mille Cuca <pedidos@seudominio>"`
   - Em **Database → Webhooks**, crie um webhook para INSERT em `orders` → a URL da função, com o header `x-webhook-secret`.
   - No painel, aba Loja, preencha o e-mail.
7. No celular ou computador do balcão, abra `/#/admin`, faça login e toque em **Ativar som**. Deixe a aba aberta.

## Modo demonstração
Sem as variáveis do Supabase, o site roda em **demonstração**: os pedidos ficam só no navegador e **não chegam à loja** (avisado na tela). Com `VITE_DEMO_ADMIN=true`, o painel abre sem login para mostrar o fluxo.

## Comandos
`npm run dev` · `npm run build` · `npx tsc -b`
