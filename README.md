# Du Bronca Bar e Barbearia · Site oficial

Site institucional com agendamento via WhatsApp da **Du Bronca Bar e Barbearia**, em Copacabana, Rio de Janeiro.

- **Tecnologia:** HTML5 semântico, CSS e JavaScript puro, sem frameworks e sem etapa de build.
- **Peso inicial no celular:** ~385 KB, com imagens responsivas e carregamento sob demanda (lazy).
- **Hospedagem:** qualquer hospedagem estática (Vercel, Netlify, GitHub Pages, Hostinger…). Basta publicar a pasta.

```
index.html          → todo o conteúdo do site (editável)
css/styles.css      → identidade visual (cores e fontes em :root)
js/main.js          → menu, galeria, status aberto/fechado e agendamento
assets/img/         → logotipo, favicon e fotos próprias
robots.txt, sitemap.xml
```

Para testar localmente: `python3 -m http.server` na pasta e abra `http://localhost:8000`.

---

## Como editar

### 1. Preços dos serviços
Em `index.html`, cada card de serviço tem:

```html
<span class="price" data-price="">Sob consulta</span>
```

Preencha `data-price` com o valor real, por exemplo `data-price="R$ 45"`. Sem valor, o card mostra **"Sob consulta"**.
O preço também aparece automaticamente nas opções do formulário de agendamento.

### 2. Profissionais
Procure por `COMO ADICIONAR UM PROFISSIONAL` em `index.html`. Copie o modelo, preencha nome, especialidades e apresentação, e salve a foto em `assets/img/equipe/` (recomendado: 600×750 px, `.webp` ou `.jpg`).
O aviso "Nossa equipe, em breve aqui" some sozinho quando o primeiro profissional é adicionado.

### 3. Depoimentos de clientes
Procure por `COMO ADICIONAR UM DEPOIMENTO REAL`. Use **apenas avaliações verdadeiras**, como as do Google, e de preferência com autorização do cliente.
O bloco convidando a avaliar no Google some sozinho quando o primeiro depoimento é adicionado.

### 4. Horário de funcionamento
Os horários aparecem em três lugares:
- `js/main.js` → `CONFIG.hours`: controla o selo "Aberto agora" e os horários do formulário;
- `index.html` → seção de contato, rodapé, barra superior e o bloco JSON-LD (`openingHoursSpecification`).

### 5. Fotos
As fotos de cortes e de ambiente são **imagens de referência de banco de imagens ([Unsplash](https://unsplash.com/license), de uso livre)**. **Elas não mostram o espaço real da Du Bronca.**
Não foi possível obter fotos atualizadas da barbearia automaticamente: o Instagram bloqueia esse acesso, e não há fotos públicas no Google ou em plataformas de agendamento.

**Recomendação forte:** troque pelas fotos reais da fachada, do salão e dos cortes. Para isso:
1. Salve as fotos em `assets/img/` (ex.: `fachada.jpg`, `salao.jpg`). Use JPG/WebP com cerca de 1600 px na maior dimensão e até ~300 KB cada.
2. Em `index.html`, substitua o `src`/`srcset` da imagem correspondente pelo caminho do arquivo e ajuste o `alt`.

| Onde                 | Classe / seção            | Sugestão de foto real                 |
|----------------------|---------------------------|---------------------------------------|
| Topo (hero)          | `.hero__img`              | Salão por dentro, bem iluminado       |
| Sobre (foto grande)  | `.about__img1`            | Fachada / entrada da Du Bronca        |
| Sobre (foto menor)   | `.about__img2`            | Detalhe das cadeiras ou bancada       |
| Serviços             | `.svc__media img`         | Um corte real de cada serviço         |
| Galeria              | `.g-item`                 | Cortes reais (filtro em `data-cat`)   |

Na galeria, cada foto tem duas fontes: a miniatura (`img src`) e a versão ampliada (`data-full` no botão). Troque as duas.

---

## Agendamento
O formulário reúne serviço(s), data, horário de preferência, nome e observações, monta uma mensagem organizada e abre o WhatsApp **(21) 98154-7391**.
- O site **não confirma reservas** e **não simula disponibilidade**. A confirmação é sempre da barbearia.
- Domingos ficam bloqueados, já que não há horário divulgado. Datas aceitas: de hoje até 60 dias.

## SEO: checklist após publicar
1. Descomente a tag `<link rel="canonical">` em `index.html` e troque `SEU-DOMINIO` pelo domínio real. Faça o mesmo em `sitemap.xml` e `robots.txt`.
2. Cadastre o domínio no [Google Search Console](https://search.google.com/search-console) e envie o `sitemap.xml`.
3. Crie ou atualize o **Perfil da Empresa no Google** com o mesmo nome, endereço e telefone do site. É o fator que mais pesa no SEO local.
4. Coloque o link do site na bio do Instagram.

O site já tem título e descrição otimizados, dados estruturados `BarberShop` (Schema.org), hierarquia de títulos, textos alternativos nas imagens e conteúdo local (Copacabana / Rio de Janeiro). Nenhuma posição no Google é garantida: o ranqueamento depende também de avaliações, tempo de domínio e da concorrência.
