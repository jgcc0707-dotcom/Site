/* Cardápio Urban Café — extraído do cardápio online oficial (urbancafe.saipos.com).
   Para editar: altere nome, desc, preco (número) ou foto (nome do arquivo em img/menu/ sem extensão; null = sem foto).
   aPartir: true exibe "a partir de" (item com variações de tamanho/opção). */
window.URBAN_MENU = [
 {
  "id": "especial-primavera-2026",
  "nome": "Especial Primavera - 2026",
  "grupo": "destaque",
  "itens": [
   {
    "id": "pink-coffee",
    "nome": "Pink Coffee",
    "desc": "Brigadeiro bicho de pé na borda e fundo da xícara, café espresso, leite vaporizado. Finalizado com chantilly.",
    "preco": 18.5,
    "aPartir": false,
    "foto": "pink-coffee"
   },
   {
    "id": "iced-morango",
    "nome": "Iced morango",
    "desc": "Bebida gelada com gostinho de infância. Leite com morango, espresso e cold foam de morango",
    "preco": 22.0,
    "aPartir": false,
    "foto": "iced-morango"
   },
   {
    "id": "pink-matcha",
    "nome": "Pink Matchá",
    "desc": "Brigadeiro bicho de pé no fundo do copo, toque de baunilha, matchá, leite e cold foam de morango",
    "preco": 25.0,
    "aPartir": false,
    "foto": "pink-matcha"
   },
   {
    "id": "pink-pancake",
    "nome": "Pink Pancake",
    "desc": "Massa de panqueca com toque de Nesquick, brigadeiro bicho de pé, Nutella, morangos e chantilly",
    "preco": 34.0,
    "aPartir": false,
    "foto": "pink-pancake"
   },
   {
    "id": "pink-na-chapa",
    "nome": "Pink na chapa",
    "desc": "Pão na chapa com brigadeiro bicho de pé, finalizado com Nutella",
    "preco": 22.0,
    "aPartir": false,
    "foto": "pink-na-chapa"
   },
   {
    "id": "brownie-especial-urban",
    "nome": "Brownie especial Urban",
    "desc": "Brownie, brigadeiro bicho de pé quentinho, morangos, sorvete e Nutella.",
    "preco": 32.0,
    "aPartir": false,
    "foto": "brownie-especial-urban"
   }
  ]
 },
 {
  "id": "cafe-da-manha",
  "nome": "Café da manhã",
  "grupo": "comer",
  "itens": [
   {
    "id": "salada-de-frutas",
    "nome": "Salada de frutas",
    "desc": "Mix de frutas . Acompanha granola e mel.",
    "preco": 16.0,
    "aPartir": false,
    "foto": "salada-de-frutas"
   },
   {
    "id": "mini-bolinho-de-laranja",
    "nome": "Mini bolinho de laranja",
    "desc": "Bolinho de laranja (unitário) + calda de laranja",
    "preco": 9.5,
    "aPartir": false,
    "foto": "mini-bolinho-de-laranja"
   },
   {
    "id": "mini-bolinho-cenoura-e-brigadeiro",
    "nome": "Mini bolinho cenoura e brigadeiro",
    "desc": "Bolinho de cenoura (unitário) + brigadeiro ao leite belga",
    "preco": 13.5,
    "aPartir": false,
    "foto": "mini-bolinho-cenoura-e-brigadeiro"
   },
   {
    "id": "pesto-toast",
    "nome": "Pesto toast",
    "desc": "Fatia de baguete italiana au levain + tomatinho cereja + mozzarela de búfala + pesto da casa",
    "preco": 25.0,
    "aPartir": false,
    "foto": "pesto-toast"
   },
   {
    "id": "parma-toast",
    "nome": "Parma toast",
    "desc": "Fatia de baguete italiana au levain + creme de ricota light + rúcula + presunto parma + redução de aceto balsâmico",
    "preco": 32.5,
    "aPartir": false,
    "foto": "parma-toast"
   },
   {
    "id": "croque-monsieur",
    "nome": "Croque monsieur",
    "desc": "Sanduíche típico francês feito com pão brioche + molho bechamel (molho branco) + presunto + queijo gruyere + queijo parmesão feito no forno. Tempo de preparo: aprox 20 minutos",
    "preco": 28.0,
    "aPartir": false,
    "foto": "croque-monsieur"
   },
   {
    "id": "banana-toast",
    "nome": "Banana toast",
    "desc": "Fatia de baguete italiana au levain + queijo minas + banana + canela + mel",
    "preco": 20.5,
    "aPartir": false,
    "foto": "banana-toast"
   },
   {
    "id": "classic-toast",
    "nome": "Classic toast",
    "desc": "Fatia de baguete italiana au levain + tomate picado + queijo muçarela + queijo parmesão",
    "preco": 20.5,
    "aPartir": false,
    "foto": "classic-toast"
   }
  ]
 },
 {
  "id": "cafes",
  "nome": "Cafés",
  "grupo": "quente",
  "itens": [
   {
    "id": "cafe-espresso",
    "nome": "Café espresso",
    "desc": "Espresso com café moído na hora, feito com café especial (SABINO TORREFAÇÃO). Variedade: Topázio; Região: Serrado Mineiro (Araxá - MG); Notas Sensoriais: Baunilha, chocolate, caramelo e frutado.",
    "preco": 7.0,
    "aPartir": true,
    "foto": "cafe-espresso"
   },
   {
    "id": "macchiato",
    "nome": "Macchiato",
    "desc": "Espresso com café moído na hora, feito com café especial (SABINO TORREFAÇÃO). Variedade: Topázio; Região: Serrado Mineiro (Araxá - MG); Notas Sensoriais: Baunilha, chocolate, caramelo e frutado.",
    "preco": 8.5,
    "aPartir": true,
    "foto": "macchiato"
   },
   {
    "id": "espresso-doce-de-leite",
    "nome": "Espresso doce de leite",
    "desc": "Espresso + doce de leite",
    "preco": 9.5,
    "aPartir": true,
    "foto": "espresso-doce-de-leite"
   },
   {
    "id": "panna",
    "nome": "Panna",
    "desc": "Espresso + chantilly",
    "preco": 8.5,
    "aPartir": true,
    "foto": "panna"
   },
   {
    "id": "espresso-nutella",
    "nome": "Espresso Nutella",
    "desc": "Espresso + Nutella",
    "preco": 12.5,
    "aPartir": true,
    "foto": "espresso-nutella"
   },
   {
    "id": "cafe-para-coar-na-mesa",
    "nome": "Café para coar na mesa",
    "desc": "Café para coar na mesa, faça da forma que preferir: mais suave ou mais intenso. CAFÉ ESPECIAL - Sabino Torrefação - Variedade: Topázio; Região: Serrado Mineiro (Araxá - MG); Notas Sensoriais: Baunilha, chocolate, caramelo e frutado.",
    "preco": 11.0,
    "aPartir": false,
    "foto": "cafe-para-coar-na-mesa"
   },
   {
    "id": "coado",
    "nome": "Coado",
    "desc": "Método hario V60 - Feito com a receita da casa: café mais suave, estilo americano. CAFÉ ESPECIAL(SABINO TORREFAÇÃO). Variedade: Topázio; Região: Serrado Mineiro (Araxá - MG); Notas Sensoriais: Baunilha, chocolate, caramelo e frutado.",
    "preco": 11.0,
    "aPartir": true,
    "foto": "coado"
   }
  ]
 },
 {
  "id": "lattes-mochas",
  "nome": "Lattes & Mochas",
  "grupo": "quente",
  "itens": [
   {
    "id": "latte",
    "nome": "Latte",
    "desc": "Espresso + leite cremoso em maior quantidade (Aprox 180 ml)",
    "preco": 12.0,
    "aPartir": false,
    "foto": "latte"
   },
   {
    "id": "brown-sugar-latte",
    "nome": "Brown sugar latte",
    "desc": "Espresso + leite cremoso + açúcar mascavo. Aprox 180 ml",
    "preco": 13.0,
    "aPartir": false,
    "foto": "brown-sugar-latte"
   },
   {
    "id": "mocha",
    "nome": "Mocha",
    "desc": "Espresso + calda de chocolate + leite cremoso",
    "preco": 14.5,
    "aPartir": true,
    "foto": "mocha"
   },
   {
    "id": "maltine-mocha",
    "nome": "Maltine mocha",
    "desc": "Espresso + calda de chocolate + ovomaltine + leite cremoso (Aprox 180 ml)",
    "preco": 17.5,
    "aPartir": false,
    "foto": "maltine-mocha"
   },
   {
    "id": "nutella-mocha",
    "nome": "Nutella mocha",
    "desc": "Espresso + Nutella + leite cremoso + chantilly (Aprox 180 ml)",
    "preco": 19.5,
    "aPartir": false,
    "foto": "nutella-mocha"
   }
  ]
 },
 {
  "id": "cappuccino-outras-bebidas-quentes",
  "nome": "Cappuccino & Outras bebidas quentes",
  "grupo": "quente",
  "itens": [
   {
    "id": "cappuccino-da-casa",
    "nome": "Cappuccino da casa",
    "desc": "Cappuccino em pó + leite cremoso (contém açúcar)",
    "preco": 13.0,
    "aPartir": true,
    "foto": "cappuccino-da-casa"
   },
   {
    "id": "cappuccino-com-nutella",
    "nome": "Cappuccino com Nutella",
    "desc": "Cappuccino da casa + Nutella + chantilly",
    "preco": 20.0,
    "aPartir": true,
    "foto": "cappuccino-com-nutella"
   },
   {
    "id": "cappuccino-italiano",
    "nome": "Cappuccino italiano",
    "desc": "Espresso + leite cremoso + espuma de leite (não contém açúcar)",
    "preco": 9.5,
    "aPartir": false,
    "foto": "cappuccino-italiano"
   },
   {
    "id": "chocolate-quente",
    "nome": "Chocolate quente",
    "desc": "Chocolate cremoso + chantilly + marshmallow",
    "preco": 15.5,
    "aPartir": true,
    "foto": "chocolate-quente"
   },
   {
    "id": "chocolate-nutella",
    "nome": "Chocolate Nutella",
    "desc": "Chocolate cremoso + Nutella + chantilly + granulado",
    "preco": 21.0,
    "aPartir": true,
    "foto": "chocolate-nutella"
   },
   {
    "id": "chocolate-ovomaltine",
    "nome": "Chocolate Ovomaltine",
    "desc": "Chocolate quente + Ovomaltine + Creme de ovomaltine + Chantilly",
    "preco": 22.0,
    "aPartir": false,
    "foto": "chocolate-ovomaltine"
   },
   {
    "id": "cha-infusionado",
    "nome": "Chá Infusionado",
    "desc": "Chá quente de ervas infusionado no infusor.",
    "preco": 9.5,
    "aPartir": true,
    "foto": null
   },
   {
    "id": "chocolate-dois-amores",
    "nome": "Chocolate Dois Amores",
    "desc": "Sorvete + chocolate quente + chantilly. Taça de 200 ml",
    "preco": 15.0,
    "aPartir": false,
    "foto": null
   }
  ]
 },
 {
  "id": "sucos",
  "nome": "Sucos",
  "grupo": "gelado",
  "itens": [
   {
    "id": "suco-maracuja-com-morango",
    "nome": "Suco maracujá com morango",
    "desc": "Aprox 300 ml",
    "preco": 12.0,
    "aPartir": true,
    "foto": "suco-maracuja-com-morango"
   },
   {
    "id": "suco-polpa",
    "nome": "Suco (polpa)",
    "desc": "",
    "preco": 9.0,
    "aPartir": true,
    "foto": "suco-polpa"
   },
   {
    "id": "suco-verde-detox-natural",
    "nome": "Suco verde detox (natural)",
    "desc": "Água de coco + couve + limão + maçã + gengibre + hortelã",
    "preco": 19.0,
    "aPartir": false,
    "foto": "suco-verde-detox-natural"
   },
   {
    "id": "suco-de-limao-e-hortela-natural",
    "nome": "Suco de limão e hortelã (natural)",
    "desc": "Suco de limão batido com hortelã",
    "preco": 10.0,
    "aPartir": false,
    "foto": null
   },
   {
    "id": "suco-de-limao",
    "nome": "Suco de limão",
    "desc": "Suco de limão natural",
    "preco": 9.0,
    "aPartir": false,
    "foto": null
   }
  ]
 },
 {
  "id": "chas-sodas",
  "nome": "Chás & Sodas",
  "grupo": "gelado",
  "itens": [
   {
    "id": "cha-gelado",
    "nome": "Chá gelado",
    "desc": "Escolha seu tipo de chá, sabor e tamanho",
    "preco": 12.5,
    "aPartir": true,
    "foto": "cha-gelado"
   },
   {
    "id": "soda-italiana",
    "nome": "Soda italiana",
    "desc": "Água com gás + xarope saborizado (contém açúcar)",
    "preco": 15.5,
    "aPartir": true,
    "foto": "soda-italiana"
   },
   {
    "id": "suchas",
    "nome": "Suchás",
    "desc": "Combinação perfeita entre chá gelado + suco (polpa). Copo de 300 ml",
    "preco": 12.5,
    "aPartir": true,
    "foto": "suchas"
   },
   {
    "id": "mate-mel-e-limao",
    "nome": "Mate, mel e limão",
    "desc": "Chá mate natural + limão + mel batidos. Copo de 300 ml",
    "preco": 12.0,
    "aPartir": false,
    "foto": "mate-mel-e-limao"
   }
  ]
 },
 {
  "id": "iced",
  "nome": "Iced",
  "grupo": "gelado",
  "itens": [
   {
    "id": "iced-matcha",
    "nome": "Iced Matcha",
    "desc": "Matcha da PUSH + leite + gelo (aprox 300 ml)",
    "preco": 16.0,
    "aPartir": true,
    "foto": "iced-matcha"
   },
   {
    "id": "iced-latte",
    "nome": "Iced Latte",
    "desc": "Espresso + leite + gelo (não contém açúcar)",
    "preco": 11.5,
    "aPartir": true,
    "foto": "iced-latte"
   },
   {
    "id": "iced-nutella",
    "nome": "Iced Nutella",
    "desc": "Espresso + leite + Nutella + gelo",
    "preco": 18.5,
    "aPartir": true,
    "foto": "iced-nutella"
   },
   {
    "id": "iced-baunilha",
    "nome": "Iced Baunilha",
    "desc": "Espresso + xarope de baunilha + leite + gelo (contém açúcar)",
    "preco": 19.0,
    "aPartir": true,
    "foto": null
   },
   {
    "id": "iced-caramelo",
    "nome": "Iced Caramelo",
    "desc": "Café espresso, leite, gelo, calda de caramelo Hershey’s e xarope de caramelo - Nova receita!",
    "preco": 19.0,
    "aPartir": true,
    "foto": "iced-caramelo"
   },
   {
    "id": "iced-mocha",
    "nome": "Iced Mocha",
    "desc": "Espresso + calda de chocolate + leite + gelo (contém açúcar)",
    "preco": 19.0,
    "aPartir": true,
    "foto": "iced-mocha"
   }
  ]
 },
 {
  "id": "smoothies",
  "nome": "Smoothies",
  "grupo": "gelado",
  "itens": [
   {
    "id": "tropical-protein",
    "nome": "Tropical protein",
    "desc": "Smoothie a base de maracujá + leite de amêndoas + Whey protein DUX coco (1 scoop) + toque de mel",
    "preco": 32.0,
    "aPartir": false,
    "foto": "tropical-protein"
   },
   {
    "id": "berry-protein",
    "nome": "Berry protein",
    "desc": "Smoothie a base de leite de amêndoas, Whey DUX de morango e frutas vermelhas",
    "preco": 32.5,
    "aPartir": false,
    "foto": "berry-protein"
   },
   {
    "id": "smoothie-classico",
    "nome": "Smoothie clássico",
    "desc": "Leite de amêndoas + banana + morango + gelo + mel (opcional)",
    "preco": 18.0,
    "aPartir": true,
    "foto": null
   }
  ]
 },
 {
  "id": "outras-bebidas-geladas",
  "nome": "Outras bebidas geladas",
  "grupo": "gelado",
  "itens": [
   {
    "id": "cappuccino-gelado",
    "nome": "Cappuccino gelado",
    "desc": "Cappuccino em pó + leite + sorvete + chantilly + calda de chocolate (decoração no copo)",
    "preco": 21.0,
    "aPartir": true,
    "foto": "cappuccino-gelado"
   },
   {
    "id": "cappuccino-gelado-ovomaltine",
    "nome": "Cappuccino gelado Ovomaltine",
    "desc": "Cappuccino em pó + leite + sorvete + ovomaltine + chantilly + calda de chocolate (decoração copo)",
    "preco": 23.0,
    "aPartir": true,
    "foto": "cappuccino-gelado-ovomaltine"
   },
   {
    "id": "berry-iced-matcha",
    "nome": "Berry Iced Matchá",
    "desc": "Iced matchá feito com Matchá Push, servido no copo com geleia de morango da casa e xarope de morango",
    "preco": 22.0,
    "aPartir": false,
    "foto": "berry-iced-matcha"
   },
   {
    "id": "cafe-gelado",
    "nome": "Café gelado",
    "desc": "Espresso + leite + sorvete + chantilly + calda de chocolate (decoração no copo)",
    "preco": 21.0,
    "aPartir": true,
    "foto": null
   },
   {
    "id": "achocolatado",
    "nome": "Achocolatado",
    "desc": "Achocolatado + leite + gelo batidos no liquidificador + calda de chocolate (decoração no copo)",
    "preco": 11.0,
    "aPartir": true,
    "foto": "achocolatado"
   },
   {
    "id": "urban-lemonade",
    "nome": "Urban lemonade",
    "desc": "Limão + xarope de cranberry + xarope de frutas vermelhas + água + gelo (contém açúcar)",
    "preco": 13.0,
    "aPartir": true,
    "foto": "urban-lemonade"
   }
  ]
 },
 {
  "id": "urbanccino-cafe",
  "nome": "Urbanccino café",
  "grupo": "gelado",
  "itens": [
   {
    "id": "caramelo-cafe",
    "nome": "Caramelo café",
    "desc": "",
    "preco": 18.5,
    "aPartir": true,
    "foto": "caramelo-cafe"
   },
   {
    "id": "doce-de-leite-cafe",
    "nome": "Doce de leite café",
    "desc": "",
    "preco": 18.5,
    "aPartir": true,
    "foto": "doce-de-leite-cafe"
   },
   {
    "id": "cookies-cream-cafe",
    "nome": "Cookies & cream café",
    "desc": "Espresso + leite + gelo + Oreo + chantilly + calda de chocolate",
    "preco": 18.5,
    "aPartir": true,
    "foto": "cookies-cream-cafe"
   },
   {
    "id": "nutella-cafe",
    "nome": "Nutella café",
    "desc": "",
    "preco": 21.5,
    "aPartir": true,
    "foto": "nutella-cafe"
   },
   {
    "id": "ovomaltine-cafe",
    "nome": "Ovomaltine café",
    "desc": "",
    "preco": 18.5,
    "aPartir": true,
    "foto": "ovomaltine-cafe"
   }
  ]
 },
 {
  "id": "urbanccino-creme",
  "nome": "Urbanccino creme",
  "grupo": "gelado",
  "itens": [
   {
    "id": "doce-de-leite-creme",
    "nome": "Doce de leite creme",
    "desc": "",
    "preco": 18.5,
    "aPartir": true,
    "foto": "doce-de-leite-creme"
   },
   {
    "id": "morango-creme",
    "nome": "Morango creme",
    "desc": "",
    "preco": 18.5,
    "aPartir": true,
    "foto": "morango-creme"
   },
   {
    "id": "cookies-cream-creme",
    "nome": "Cookies & cream creme",
    "desc": "",
    "preco": 18.5,
    "aPartir": true,
    "foto": "cookies-cream-creme"
   },
   {
    "id": "nutella-creme",
    "nome": "Nutella creme",
    "desc": "",
    "preco": 21.5,
    "aPartir": true,
    "foto": "nutella-creme"
   },
   {
    "id": "sensacao",
    "nome": "Sensação",
    "desc": "Urbanccino de morango + Nutella",
    "preco": 22.5,
    "aPartir": true,
    "foto": "sensacao"
   },
   {
    "id": "ovomaltine-creme",
    "nome": "Ovomaltine creme",
    "desc": "",
    "preco": 18.5,
    "aPartir": true,
    "foto": "ovomaltine-creme"
   }
  ]
 },
 {
  "id": "sanduiches-na-chapa",
  "nome": "Sanduíches na chapa",
  "grupo": "comer",
  "itens": [
   {
    "id": "pao-na-chapa",
    "nome": "Pão na chapa",
    "desc": "Baguete rústica + manteiga na chapa",
    "preco": 8.5,
    "aPartir": false,
    "foto": "pao-na-chapa"
   },
   {
    "id": "baguete-au-levain-na-chapa",
    "nome": "Baguete au levain na chapa",
    "desc": "Fatia de baguete francesa na chapa + requeijão",
    "preco": 14.5,
    "aPartir": false,
    "foto": "baguete-au-levain-na-chapa"
   },
   {
    "id": "pao-na-chapa-com-nutella",
    "nome": "Pão na chapa com Nutella",
    "desc": "Baguete rústica na chapa + Nutella + Ovomaltine",
    "preco": 20.0,
    "aPartir": false,
    "foto": "pao-na-chapa-com-nutella"
   },
   {
    "id": "pao-com-ovo",
    "nome": "Pão com ovo",
    "desc": "Baguete rústica + ovo + queijo muçarela",
    "preco": 14.0,
    "aPartir": false,
    "foto": "pao-com-ovo"
   },
   {
    "id": "requeijao-na-chapa",
    "nome": "Requeijão na chapa",
    "desc": "Baguete rústica recheada com requeijão e uma casquinha crocante",
    "preco": 20.5,
    "aPartir": false,
    "foto": "requeijao-na-chapa"
   },
   {
    "id": "meia-cura-na-chapa",
    "nome": "Meia cura na chapa",
    "desc": "Baguete rústica + queijo minas meia cura selado na chapa",
    "preco": 23.5,
    "aPartir": false,
    "foto": "meia-cura-na-chapa"
   },
   {
    "id": "pao-na-chapa-com-parmesao",
    "nome": "Pão na chapa com parmesão",
    "desc": "Pão na chapa + manteiga com ervas (cebolinha e salsinha) + queijo parmesão selado na chapa",
    "preco": 19.0,
    "aPartir": false,
    "foto": "pao-na-chapa-com-parmesao"
   },
   {
    "id": "lanche-natural-peito-de-peru-minas-e-pesto",
    "nome": "Lanche natural (Peito de peru, minas e pesto)",
    "desc": "Pão 100% integral + peito de peru + queijo minas + rúcula + tomate + molho pesto da casa",
    "preco": 29.5,
    "aPartir": false,
    "foto": "lanche-natural-peito-de-peru-minas-e-pesto"
   },
   {
    "id": "misto-quente",
    "nome": "Misto quente",
    "desc": "Baguete rústica + presunto + queijo muçarela",
    "preco": 17.5,
    "aPartir": false,
    "foto": "misto-quente"
   },
   {
    "id": "misto-quente-com-bacon",
    "nome": "Misto quente com bacon",
    "desc": "Baguete rústica + presunto + queijo muçarela + bacon",
    "preco": 22.0,
    "aPartir": false,
    "foto": "misto-quente-com-bacon"
   },
   {
    "id": "bauru",
    "nome": "Bauru",
    "desc": "Baguete rústica + presunto + queijo muçarela + tomate",
    "preco": 20.0,
    "aPartir": false,
    "foto": "bauru"
   },
   {
    "id": "misto-mortadela",
    "nome": "Misto mortadela",
    "desc": "Baguete rústica (fermentação natural) + mortadela + queijo muçarela + rúcula",
    "preco": 19.0,
    "aPartir": false,
    "foto": "misto-mortadela"
   },
   {
    "id": "queijo-quente",
    "nome": "Queijo quente",
    "desc": "Baguete rústica + queijo cheddar + queijo muçarela",
    "preco": 17.5,
    "aPartir": false,
    "foto": "queijo-quente"
   },
   {
    "id": "bauru-leve",
    "nome": "Bauru leve",
    "desc": "Baguete rústica + peito de peru + queijo muçarela + tomate",
    "preco": 22.0,
    "aPartir": false,
    "foto": "bauru-leve"
   },
   {
    "id": "americano",
    "nome": "Americano",
    "desc": "Baguete rústica + presunto + queijo cheddar + 1 ovo + bacon + requeijão. Carinhosamente chamado de X- Bruno",
    "preco": 27.0,
    "aPartir": false,
    "foto": "americano"
   },
   {
    "id": "pao-na-chapa-casadinho",
    "nome": "Pão na chapa casadinho",
    "desc": "Metade requeijão na chapa + Metade Pão na chapa com Nutella",
    "preco": 22.0,
    "aPartir": false,
    "foto": "pao-na-chapa-casadinho"
   },
   {
    "id": "sanduiche-de-parma",
    "nome": "Sanduíche de parma",
    "desc": "Baguete rústica com azeite + mozzarela de búfala + presunto parma + rúcula + tomate",
    "preco": 28.5,
    "aPartir": false,
    "foto": "sanduiche-de-parma"
   },
   {
    "id": "pao-na-chapa-com-requeijao-na-saida",
    "nome": "Pão na chapa com requeijão na saída",
    "desc": "Pão na chapa + Requeijão",
    "preco": 14.0,
    "aPartir": false,
    "foto": "pao-na-chapa-com-requeijao-na-saida"
   },
   {
    "id": "minas-quente",
    "nome": "Minas quente",
    "desc": "Baguete rústica na chapa + queijo minas + orégano",
    "preco": 18.0,
    "aPartir": false,
    "foto": "minas-quente"
   },
   {
    "id": "misto-quente-leve",
    "nome": "Misto quente leve",
    "desc": "Baguete rústica + peito de peru + queijo minas",
    "preco": 22.0,
    "aPartir": false,
    "foto": "misto-quente-leve"
   }
  ]
 },
 {
  "id": "ovos-mexidos",
  "nome": "Ovos mexidos",
  "grupo": "comer",
  "itens": [
   {
    "id": "monte-seus-ovos-mexidos",
    "nome": "Monte seus OVOS MEXIDOS",
    "desc": "Base inicial de 3 ovos + sal (não acompanha torradas). Feito na manteiga",
    "preco": 9.5,
    "aPartir": false,
    "foto": null
   },
   {
    "id": "ovos-mexidos-simples",
    "nome": "Ovos mexidos simples",
    "desc": "3 ovos mexidos. Acompanha 4 torradinhas",
    "preco": 14.5,
    "aPartir": false,
    "foto": "ovos-mexidos-simples"
   },
   {
    "id": "ovos-mexidos-com-tomate",
    "nome": "Ovos mexidos com tomate",
    "desc": "3 ovos mexidos + tomate + sal + orégano. Acompanha 4 torradinhas",
    "preco": 16.0,
    "aPartir": false,
    "foto": "ovos-mexidos-com-tomate"
   },
   {
    "id": "ovos-mexidos-com-bacon",
    "nome": "Ovos mexidos com bacon",
    "desc": "3 ovos mexidos + bacon + sal + orégano. Acompanha 4 torradinhas",
    "preco": 19.0,
    "aPartir": false,
    "foto": "ovos-mexidos-com-bacon"
   },
   {
    "id": "ovos-mexidos-com-parma",
    "nome": "Ovos mexidos com parma",
    "desc": "3 ovos mexidos + presunto parma + queijo parmesão ralado. Acompanha 4 torradinhas",
    "preco": 32.0,
    "aPartir": false,
    "foto": "ovos-mexidos-com-parma"
   },
   {
    "id": "ovos-cremosos",
    "nome": "Ovos cremosos",
    "desc": "3 ovos mexidos + cream cheese + muçarela + sal + orégano. Acompanha 4 torradinhas",
    "preco": 20.0,
    "aPartir": false,
    "foto": "ovos-cremosos"
   },
   {
    "id": "ovos-cremosos-com-tomate",
    "nome": "Ovos cremosos com tomate",
    "desc": "3 ovos mexidos + cream cheese + muçarela + tomate + sal + orégano. Acompanha 4 torradinhas",
    "preco": 21.5,
    "aPartir": false,
    "foto": "ovos-cremosos-com-tomate"
   },
   {
    "id": "ovos-cremosos-com-bacon",
    "nome": "Ovos cremosos com bacon",
    "desc": "3 ovos mexidos + cream cheese + muçarela + bacon + sal + orégano. Acompanha 4 torradinhas",
    "preco": 24.5,
    "aPartir": false,
    "foto": "ovos-cremosos-com-bacon"
   },
   {
    "id": "ovos-cremosos-com-parma",
    "nome": "Ovos cremosos com parma",
    "desc": "3 ovos mexidos + cream cheese + muçarela + presunto parma + sal + orégano. Acompanha 4 torradinhas",
    "preco": 33.0,
    "aPartir": false,
    "foto": "ovos-cremosos-com-parma"
   },
   {
    "id": "ovos-cremosos-caprese",
    "nome": "Ovos cremosos caprese",
    "desc": "3 ovos mexidos + cream cheese + muçarela + tomate cereja + sal + orégano. Finalizado com pesto da casa. Acompanha 4 torradinhas",
    "preco": 28.0,
    "aPartir": false,
    "foto": "ovos-cremosos-caprese"
   }
  ]
 },
 {
  "id": "omeletes",
  "nome": "Omeletes",
  "grupo": "comer",
  "itens": [
   {
    "id": "monte-sua-omelete",
    "nome": "Monte sua OMELETE",
    "desc": "Base inicial de 3 ovos + sal (não acompanha torradinhas). Feito na manteiga",
    "preco": 9.5,
    "aPartir": false,
    "foto": null
   },
   {
    "id": "omelete-da-casa",
    "nome": "Omelete da casa",
    "desc": "3 ovos + queijo cheddar + tomate picado + sal + alecrim",
    "preco": 13.5,
    "aPartir": false,
    "foto": "omelete-da-casa"
   },
   {
    "id": "omelete-americano",
    "nome": "Omelete americano",
    "desc": "3 ovos com sal e orégano, recheado com presunto, queijo cheddar, bacon e requeijão.",
    "preco": 23.5,
    "aPartir": false,
    "foto": null
   },
   {
    "id": "omelete-caprese",
    "nome": "Omelete caprese",
    "desc": "3 ovos com sal e orégano, recheado com mozzarela de búfula, tomate cereja, pesto da casa e rúcula.",
    "preco": 19.5,
    "aPartir": false,
    "foto": "omelete-caprese"
   },
   {
    "id": "omelete-simples",
    "nome": "Omelete simples",
    "desc": "3 ovos + presunto + queijo muçarela + sal + orégano",
    "preco": 15.5,
    "aPartir": false,
    "foto": "omelete-simples"
   },
   {
    "id": "omelete-leve",
    "nome": "Omelete leve",
    "desc": "3 ovos + queijo muçarela + peito de peru + cream cheese + sal + orégano",
    "preco": 18.5,
    "aPartir": false,
    "foto": "omelete-leve"
   }
  ]
 },
 {
  "id": "toasts",
  "nome": "Toasts",
  "grupo": "comer",
  "itens": [
   {
    "id": "cream-cheese-toast",
    "nome": "Cream cheese toast",
    "desc": "Fatia de pão na chapa + cream cheese + pimenta do reino e azeite (opcionais)",
    "preco": 16.5,
    "aPartir": true,
    "foto": "cream-cheese-toast"
   },
   {
    "id": "bacon-egg-toast",
    "nome": "Bacon egg toast",
    "desc": "Fatia de pão na chapa + ovos mexidos cremoso + bacon em tiras",
    "preco": 24.5,
    "aPartir": true,
    "foto": "bacon-egg-toast"
   },
   {
    "id": "toast-cottage-e-morango",
    "nome": "Toast cottage e morango",
    "desc": "Fatia de baguete au levain na chapa com queijo cottage, servido com geleia de morango da casa",
    "preco": 21.0,
    "aPartir": false,
    "foto": "toast-cottage-e-morango"
   }
  ]
 },
 {
  "id": "french-toast",
  "nome": "French toast",
  "grupo": "comer",
  "itens": [
   {
    "id": "french-toast-classica",
    "nome": "French toast clássica",
    "desc": "Também conhecida como rabanada, acompanha maple syrup",
    "preco": 20.5,
    "aPartir": false,
    "foto": "french-toast-classica"
   },
   {
    "id": "french-toast-frutas-vermelhas",
    "nome": "French toast frutas vermelhas",
    "desc": "French toast + calda de frutas vermelhas caseira",
    "preco": 22.0,
    "aPartir": false,
    "foto": "french-toast-frutas-vermelhas"
   }
  ]
 },
 {
  "id": "especiais-cafe-da-manha",
  "nome": "Especiais café da manhã",
  "grupo": "comer",
  "itens": [
   {
    "id": "tabua-america",
    "nome": "Tábua América",
    "desc": "Panquecas americanas + ovos cremosos com bacon + 3 acompanhamentos a sua escolha + bebida a sua escolha (latte, espresso ou suco). Tempo de preparo médio: 20 min",
    "preco": 45.0,
    "aPartir": true,
    "foto": "tabua-america"
   }
  ]
 },
 {
  "id": "panquecas-americanas",
  "nome": "Panquecas americanas",
  "grupo": "comer",
  "itens": [
   {
    "id": "urban-lab-panquecas",
    "nome": "Urban Lab Panquecas",
    "desc": "MONTE SUA PANQUECA - Escolha a massa que preferir, adicione cobertura e toppings",
    "preco": 12.5,
    "aPartir": true,
    "foto": null
   },
   {
    "id": "panqueca-tradicional",
    "nome": "Panqueca tradicional",
    "desc": "Açúcar de confeiteiro polvilhado. Acompanha Maple Syrup",
    "preco": 16.0,
    "aPartir": false,
    "foto": "panqueca-tradicional"
   },
   {
    "id": "panqueca-frutas-vermelhas",
    "nome": "Panqueca frutas vermelhas",
    "desc": "Panquecas americanas + açúcar de confeiteiro + calda de frutas vermelhas caseira",
    "preco": 20.0,
    "aPartir": false,
    "foto": "panqueca-frutas-vermelhas"
   },
   {
    "id": "panqueca-ninho-e-morango",
    "nome": "Panqueca ninho e morango",
    "desc": "Massa tradicional + brigadeiro de ninho + morangos.",
    "preco": 26.0,
    "aPartir": false,
    "foto": "panqueca-ninho-e-morango"
   }
  ]
 },
 {
  "id": "doces-vitrine",
  "nome": "Doces vitrine",
  "grupo": "doce",
  "itens": [
   {
    "id": "bombom-de-brownie",
    "nome": "Bombom de brownie",
    "desc": "Brigadeiro unitário (20 gr)",
    "preco": 7.0,
    "aPartir": true,
    "foto": "bombom-de-brownie"
   },
   {
    "id": "brigadeiro-unidade",
    "nome": "Brigadeiro (unidade)",
    "desc": "Brigadeiro unitário (20 gr)",
    "preco": 3.0,
    "aPartir": true,
    "foto": "brigadeiro-unidade"
   },
   {
    "id": "mini-bolinho-de-cenoura",
    "nome": "Mini bolinho de cenoura",
    "desc": "",
    "preco": 13.5,
    "aPartir": false,
    "foto": null
   },
   {
    "id": "tortinha-de-maca",
    "nome": "Tortinha de maçã",
    "desc": "",
    "preco": 16.0,
    "aPartir": false,
    "foto": null
   },
   {
    "id": "brownie",
    "nome": "Brownie",
    "desc": "Brownie tradicional (por unidade)",
    "preco": 7.0,
    "aPartir": false,
    "foto": null
   },
   {
    "id": "tortinha-banoffee",
    "nome": "Tortinha banoffee",
    "desc": "Massinha de torta + doce de leite da casa + banana + merengue maçaricado",
    "preco": 13.5,
    "aPartir": false,
    "foto": "tortinha-banoffee"
   },
   {
    "id": "tortinha-ninho-com-nutella",
    "nome": "Tortinha ninho com Nutella",
    "desc": "Massinha de torta + brigadeiro de Nutella + mousse de Ninho",
    "preco": 15.5,
    "aPartir": false,
    "foto": "tortinha-ninho-com-nutella"
   },
   {
    "id": "tortinha-de-chocolate-com-frutas-vermelhas",
    "nome": "Tortinha de chocolate com frutas vermelhas",
    "desc": "Torta de chocolate + brigadeiro de nutella + calda de frutas vermelhas + 1 bola de sorvete de creme.",
    "preco": 18.0,
    "aPartir": false,
    "foto": "tortinha-de-chocolate-com-frutas-vermelhas"
   },
   {
    "id": "cheesecake-de-frutas-vermelhas",
    "nome": "Cheesecake de frutas vermelhas",
    "desc": "",
    "preco": 18.0,
    "aPartir": false,
    "foto": "cheesecake-de-frutas-vermelhas"
   },
   {
    "id": "cheesecake-de-brigadeiro",
    "nome": "Cheesecake de brigadeiro",
    "desc": "",
    "preco": 18.0,
    "aPartir": false,
    "foto": "cheesecake-de-brigadeiro"
   }
  ]
 },
 {
  "id": "sobremesas",
  "nome": "Sobremesas",
  "grupo": "doce",
  "itens": [
   {
    "id": "affogato",
    "nome": "Affogato",
    "desc": "Espresso + sorvete de creme",
    "preco": 14.0,
    "aPartir": false,
    "foto": null
   },
   {
    "id": "affogato-especial",
    "nome": "Affogato especial",
    "desc": "Espresso + sorvete de creme + cobertura a sua escolha",
    "preco": 19.5,
    "aPartir": true,
    "foto": "affogato-especial"
   },
   {
    "id": "sorvete-com-brigadeiro",
    "nome": "Sorvete com brigadeiro",
    "desc": "Sorvete de creme + crocante de castanha de caju + brigadeiro gourmet quentinho",
    "preco": 22.0,
    "aPartir": false,
    "foto": "sorvete-com-brigadeiro"
   },
   {
    "id": "brownie-com-sorvete",
    "nome": "Brownie com sorvete",
    "desc": "Brownie + sorvete de creme",
    "preco": 15.0,
    "aPartir": false,
    "foto": "brownie-com-sorvete"
   },
   {
    "id": "brownie-especial",
    "nome": "Brownie especial",
    "desc": "Brownie + Nutella + sorvete de creme",
    "preco": 20.0,
    "aPartir": false,
    "foto": "brownie-especial"
   },
   {
    "id": "brownie-especial-morango",
    "nome": "Brownie especial morango",
    "desc": "Brownie + Nutella + morango + sorvete de creme",
    "preco": 29.0,
    "aPartir": false,
    "foto": "brownie-especial-morango"
   }
  ]
 },
 {
  "id": "bebidas-geladeira",
  "nome": "Bebidas geladeira",
  "grupo": "gelado",
  "itens": [
   {
    "id": "agua-sem-gas",
    "nome": "Água sem gás",
    "desc": "Garrafa crystal 500 ml",
    "preco": 4.0,
    "aPartir": false,
    "foto": "agua-sem-gas"
   },
   {
    "id": "agua-com-gas",
    "nome": "Água com gás",
    "desc": "Garrafa Crystal 500 ml",
    "preco": 5.0,
    "aPartir": false,
    "foto": "agua-com-gas"
   },
   {
    "id": "refrigerante",
    "nome": "Refrigerante",
    "desc": "Lata 350 ml",
    "preco": 6.0,
    "aPartir": true,
    "foto": null
   },
   {
    "id": "suco-del-valle-lata",
    "nome": "Suco del valle lata",
    "desc": "",
    "preco": 5.5,
    "aPartir": true,
    "foto": null
   },
   {
    "id": "sprite-fresh-lemon",
    "nome": "Sprite Fresh Lemon",
    "desc": "Garrafa 510 ml",
    "preco": 7.5,
    "aPartir": false,
    "foto": null
   },
   {
    "id": "agua-tonica",
    "nome": "Água Tônica",
    "desc": "Lata 350 ml",
    "preco": 6.0,
    "aPartir": false,
    "foto": "agua-tonica"
   },
   {
    "id": "energetico-monster",
    "nome": "Energético Monster",
    "desc": "Lata 436 ml",
    "preco": 14.0,
    "aPartir": false,
    "foto": "energetico-monster"
   }
  ]
 }
];
