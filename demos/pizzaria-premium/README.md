# Site-cardápio · Brasita Pizzaria Delivery

Site com cardápio interativo, montagem de pizza, carrinho, checkout e envio do pedido pelo WhatsApp, além de painel administrativo com login e banco de dados (Supabase).

**Dados:** cardápio, preços (Broto e Grande), horários, endereço, telefone, WhatsApp e avaliações vêm do site oficial brasitapizzaria.com. O que o site oficial **não** informa fica desligado até a pizzaria configurar no painel:

| Item | Situação inicial |
|---|---|
| Meio a meio | 1 sabor por tamanho (mude em **Tamanhos → Máximo de sabores**) |
| Regra de preço com vários sabores | "sabor mais caro" (mude em **Entrega e pagamento**) |
| Bordas e adicionais | nenhum cadastrado |
| Taxa de entrega | "a combinar" |
| Formas de pagamento | combinadas pelo WhatsApp |
| Sobremesas, combos e promoções | categorias criadas, sem produtos (ficam ocultas) |

## Rodar localmente

```bash
npm install
npm run dev            # http://localhost:5173
npm test               # testes de cálculo (preços, divisão de sabores, taxa, troco, mensagem)
npm run build
```

Sem Supabase configurado, o site funciona em **modo local**: lê os dados de `src/data/seed.ts` e o painel fica bloqueado. Para testar o painel sem banco, use `VITE_ALLOW_LOCAL_ADMIN=true` (apenas desenvolvimento: **não há login** nesse modo e os dados ficam no navegador).

## Colocar em produção (Supabase)

1. Crie um projeto em supabase.com.
2. No **SQL Editor**, rode `supabase/schema.sql` e depois `supabase/seed.sql` (dados da Brasita).
3. Em **Authentication → Users**, crie o usuário do dono (e-mail e senha).
4. Torne-o administrador:
   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'email-do-dono@exemplo.com';
   ```
5. Copie `.env.example` para `.env` e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` (Project Settings → API).
   - A chave **anon** é pública por definição; a proteção vem das políticas RLS.
   - **Nunca** coloque a `service_role` no frontend.
6. `npm run build` e publique a pasta `dist/` (Netlify, Cloudflare Pages, Vercel Pro…). Configure a reescrita de rotas para `index.html` (SPA). Se a hospedagem não permitir, use `VITE_HASH_ROUTER=true`.
7. Acesse `/admin` e entre com o usuário do dono.

Para regerar o `seed.sql` depois de mudar `src/data/seed.ts`: `npx vite-node scripts/gen-seed.ts`.

### Segurança

- RLS em todas as tabelas: visitantes leem só itens ativos; inserir, editar e excluir exige usuário presente em `admins`.
- Fotos no bucket `cardapio` (público para leitura; envio só por administradores; máx. 5 MB; WebP/JPG/PNG). O painel redimensiona e converte para WebP antes de enviar.
- As políticas foram testadas em PostgreSQL 16: visitante não altera dados, usuário logado sem ser admin não altera configurações nem envia fotos, admin altera e vê itens inativos.

## Painel (`/admin`)

Produtos (foto, preço por tamanho, opções, ativo/inativo, destaque), categorias, tamanhos (máximo de sabores), bordas (preço por tamanho), adicionais, promoções (% por produto ou categoria, com datas), taxa de entrega (a combinar, fixa ou por bairro), pedido mínimo, formas de pagamento e troco, regra de preço dos sabores, horários, WhatsApp, dados da loja e cor da marca.

## Pedido pelo WhatsApp

O checkout monta a mensagem (itens, tamanhos, sabores, borda, adicionais, observações, endereço, pagamento, troco, taxa e total) e abre o link oficial `https://wa.me/<número>?text=<mensagem codificada>`. Não há pagamento online: a pizzaria confirma pela conversa.

## Estrutura

```
src/lib/        tipos, cálculo de preços (testado), horários, mensagem do WhatsApp, SEO
src/data/       seed (dados oficiais), repositório local e Supabase
src/state/      cardápio e carrinho
src/features/   montagem do produto, carrinho e checkout
src/pages/      início e cardápio
src/admin/      painel administrativo
supabase/       schema.sql (tabelas + RLS + storage) e seed.sql
e2e/            teste de ponta a ponta (Playwright)
```
