# Astrud — site

Site do Astrud — Restaurante & Wine Bar (Presidente Prudente).
Identidade principal do Instagram @astrudpp: laranja + verde-escuro, monograma e "Pronto para comer bem".
A seção Happy Wine usa a identidade da campanha (losangos arlequim do cardápio).

Fontes do conteúdo: cardápio oficial (PDF) e perfil do Instagram @astrudpp:
- `src/data/menu.ts` — Happy Wine (4 etapas, preços, regrinhas de ouro), à la carte, Astrud Celebration, Nosso Espaço e TPM.
- `src/config/astrud.ts` — nome, assinatura e telefone **(18) 99616-9070**.

- Endereço (Av. Washington Luiz, 1038 — CEP 19015-150), Instagram e Linktree vieram do perfil.
- Fotos em `public/ig/` foram recortadas de um print do perfil (baixa resolução).

**Funcionalidades**: cardápio interativo (filtros, busca, modal, Happy Wine com opções), pedido com
total automático enviado ao WhatsApp, reserva com validação (sem confirmação automática), galeria com
lightbox, menu com seção ativa, parallax e animações (respeitam movimento reduzido).

Fotos em `public/foto/` são **ilustrativas** (Unsplash) e aparecem marcadas como tal.

**A preencher**: horários, história oficial (`aboutIsPlaceholder`) e confirmação do WhatsApp (ficam ocultos até serem preenchidos em `src/config/astrud.ts`).
Para melhor qualidade, substituir as fotos por arquivos originais em alta resolução.

```bash
npm install && npm run dev
```
