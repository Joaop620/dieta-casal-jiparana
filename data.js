window.DIETA_DATA = {
  meta: {
    city: "Ji-Paraná, RO",
    startDate: "2026-12-14",
    endDate: "2026-12-31",
    planName: "Rotina e Mercado",
    currency: "BRL"
  },

  profiles: {
    ele: {
      id: "ele",
      name: "Você (Marido)",
      shortName: "Ele",
      age: 25,
      heightCm: 194,
      initialWeightKg: 120,
      targetWeightKg: 98,
      goalTitle: "Emagrecer preservando massa magra",
      paceNote: "Perda estimada: 0,8 a 1,0 kg/semana",
      tdeeKcal: 3500,
      targetKcal: 2515,
      deficitOrBalance: "Déficit ~985 kcal/dia",
      macros: {
        protein: 175,
        carbs: 295,
        fat: 68
      },
      waterTargetMl: 4500,
      waterNote: "4,2 a 4,8 L/dia"
    },
    ela: {
      id: "ela",
      name: "Lua",
      shortName: "Lua",
      age: 25,
      heightCm: 161,
      initialWeightKg: 62,
      targetWeightKg: 62,
      goalTitle: "Manter peso e ganhar resistência",
      paceNote: "Reserva de carboidratos p/ cardio e treino",
      tdeeKcal: 2080,
      targetKcal: 1750,
      deficitOrBalance: "Manutenção enxuta",
      macros: {
        protein: 115,
        carbs: 215,
        fat: 47
      },
      waterTargetMl: 2500,
      waterNote: "2,2 a 2,5 L/dia (+500 ml no treino)"
    }
  },

  recipes: [
    {
      id: "rec_cuscuz",
      title: "Cuscuz recheado de frigideira",
      time: "5 min",
      tag: "Café da manhã",
      ingredients: "Flocão de milho hidratado, ovos, sal e orégano",
      steps: "Hidrate o flocão com água e sal por 5 min. Em frigideira antiaderente untada com 1 fio de óleo, espalhe metade do cuscuz, coloque os ovos mexidos no centro, cubra com o restante e abafe com tampa por 3 min em fogo baixo."
    },
    {
      id: "rec_frango_cremoso",
      title: "Frango cremoso sem creme de leite",
      time: "15 min",
      tag: "Marmita almoço",
      ingredients: "Peito de frango desfiado, 1 cenoura ralada, tomate, alho e caldo do cozimento",
      steps: "Bata 1 xícara do caldo do cozimento do frango com metade de uma cenoura cozida e 1 dente de alho no liquidificador. Despeje sobre o frango desfiado com tomate picado e orégano e apure por 3 minutos."
    },
    {
      id: "rec_lombo_pressao",
      title: "Lombo suíno dourado na pressão",
      time: "25 min",
      tag: "Marmita jantar",
      ingredients: "1 kg de lombo suíno em peça, alho, limão, vinagre, colorau e cebola",
      steps: "Tempere a peça com alho, sal, suco de 1 limão, vinagre e colorau. Sele todos os lados na panela de pressão com 1 fio de óleo, adicione cebola em rodelas e 1/2 copo de água. Deixe 15 min na pressão e fatie depois de esfriar."
    },
    {
      id: "rec_escondidinho",
      title: "Escondidinho de mandioca com acém",
      time: "25 min",
      tag: "Marmita jantar",
      ingredients: "Mandioca cozida, um pouco de leite e acém moído refogado",
      steps: "Amasse a mandioca quente com um fio do caldo ou 2 colheres de leite e sal até virar purê firme. Monte nos potes: camada de acém moído bem temperado embaixo e purê de mandioca por cima."
    },
    {
      id: "rec_panqueca",
      title: "Panqueca rápida de banana e aveia",
      time: "6 min",
      tag: "Café ou lanche",
      ingredients: "Ovos, banana madura, aveia em flocos e canela opcional",
      steps: "Amasse bem a banana com um garfo, misture os ovos e a aveia até formar massa homogênea. Doure dos dois lados em frigideira antiaderente em fogo baixo."
    },
    {
      id: "rec_molho_salada",
      title: "Molho de limão e alho para saladas",
      time: "2 min",
      tag: "Saladas",
      ingredients: "Suco de 2 limões, 4 col. sopa vinagre, alho picado, orégano e sal",
      steps: "Misture tudo em um potinho fechado na geladeira. Dura 7 dias e substitui maionese ou azeite em saladas de repolho, tomate e cenoura."
    }
  ],

  defaultWeeklyPlan: [
    { dayId: "seg", dayName: "Segunda", lunch: "Frango desfiado + arroz e legumes", dinner: "Acém moído + mandioca" },
    { dayId: "ter", dayName: "Terça", lunch: "Frango desfiado + arroz e legumes", dinner: "Lombo suíno + arroz e legumes" },
    { dayId: "qua", dayName: "Quarta", lunch: "Acém moído + arroz e legumes", dinner: "Frango desfiado + macarrão" },
    { dayId: "qui", dayName: "Quinta", lunch: "Lombo suíno + arroz e legumes", dinner: "Acém moído + mandioca" },
    { dayId: "sex", dayName: "Sexta", lunch: "Frango desfiado + arroz e legumes", dinner: "Lombo suíno + macarrão" },
    { dayId: "sab", dayName: "Sábado", lunch: "Acém moído + arroz e legumes", dinner: "Refeição livre moderada" },
    { dayId: "dom", dayName: "Domingo", lunch: "Frango ou lombo fresco + salada", dinner: "Marmita nova (mutirão)" }
  ],

  weeklyMealOptions: [
    "Frango desfiado + arroz e legumes",
    "Acém moído + arroz e legumes",
    "Lombo suíno + arroz e legumes",
    "Acém moído + mandioca",
    "Frango desfiado + mandioca",
    "Frango desfiado + macarrão",
    "Acém moído + macarrão",
    "Lombo suíno + macarrão",
    "Frango ou lombo fresco + salada",
    "Marmita nova (mutirão)",
    "Refeição livre moderada"
  ],

  jiparanaDayTips: [
    {
      day: "Domingo",
      badge: "Feira T-1 e preparo",
      text: "Feira livre na Rua Castelo Branco (T-1, em frente ao Tiradentes) pela manhã para pegar banana, mamão, mandioca e legumes frescos antes do preparo das marmitas."
    },
    {
      day: "Segunda-feira",
      badge: "Início da semana",
      text: "Semana abastecida com as marmitas na geladeira. Vale consultar os encartes online do Taí Max e Irmãos Gonçalves para acompanhar as ofertas de carne."
    },
    {
      day: "Terça-feira",
      badge: "Hortifrúti em oferta",
      text: "Terças e quartas costumam ter promoções de frutas e legumes nos supermercados de Ji-Paraná caso precise repor algo."
    },
    {
      day: "Quarta-feira",
      badge: "Feirão e Feira T-14",
      text: "Funciona o Feirão do Produtor Robson Guimarães (Av. Marechal Rondon, 1322, tarde e noite) e a Feira Livre da Av. das Seringueiras (T-14)."
    },
    {
      day: "Quinta-feira",
      badge: "Feirão do Produtor",
      text: "O Feirão do Produtor abre o dia inteiro hoje. Bom momento também para repor aveia, amendoim e temperos por peso em loja natural."
    },
    {
      day: "Sexta-feira",
      badge: "Feirão pela manhã",
      text: "Feirão do Produtor aberto pela manhã. Confira se faltam ovos ou frango no Atacadão para cozinhar no domingo."
    },
    {
      day: "Sábado",
      badge: "Feira T-21",
      text: "Feira livre na Rua Imburana (T-21). Bom dia para fechar as compras da feira e do atacarejo antes do domingo."
    }
  ],

  beanModes: {
    sem_feijao: { id: "sem_feijao", label: "Sem feijão" },
    lentilha: { id: "lentilha", label: "Lentilha" },
    feijao: { id: "feijao", label: "Com feijão" }
  },

  meals: [
    {
      id: "cafe",
      timeLabel: "07:00",
      title: "Café da manhã",
      prepTime: "5 min",
      tip: "Deixe o cuscuz já hidratado em um pote fechado na geladeira; de manhã cozinha em 5 min na cuscuzeira ou 2 min no micro-ondas.",
      options: [
        {
          id: "cafe_cuscuz",
          label: "Cuscuz + ovos",
          ele: {
            kcal: 560,
            protein: 25,
            cooked: [
              "150g cuscuz de milho pronto",
              "3 ovos mexidos",
              "1 banana média (100g)",
              "Café puro ou c/ adoçante"
            ],
            raw: [
              "75g flocão de milho seco + água e sal",
              "3 ovos inteiros",
              "1 banana (100g)",
              "Café coado s/ açúcar"
            ]
          },
          ela: {
            kcal: 375,
            protein: 16,
            cooked: [
              "100g cuscuz de milho pronto",
              "2 ovos mexidos",
              "1 banana pequena (70g) ou 100g mamão",
              "Café puro ou c/ adoçante"
            ],
            raw: [
              "45g flocão de milho seco + água e sal",
              "2 ovos inteiros",
              "1 banana pequena (70g) ou mamão (100g)",
              "Café coado s/ açúcar"
            ]
          }
        },
        {
          id: "cafe_pao",
          label: "Pão + ovos",
          ele: {
            kcal: 470,
            protein: 25,
            cooked: [
              "2 fatias de pão de forma (50g)",
              "3 ovos mexidos",
              "1 banana média (100g)",
              "Café s/ açúcar"
            ],
            raw: [
              "2 fatias de pão de forma",
              "3 ovos inteiros mexidos",
              "1 banana (100g)",
              "Café coado s/ açúcar"
            ]
          },
          ela: {
            kcal: 355,
            protein: 18,
            cooked: [
              "2 fatias de pão de forma (50g)",
              "2 ovos mexidos",
              "1 banana pequena (70g) ou 100g mamão",
              "Café s/ açúcar"
            ],
            raw: [
              "2 fatias de pão de forma",
              "2 ovos inteiros mexidos",
              "1 fruta pequena (70g banana ou 100g mamão)",
              "Café coado s/ açúcar"
            ]
          }
        },
        {
          id: "cafe_panqueca",
          label: "Panqueca de aveia",
          ele: {
            kcal: 465,
            protein: 24,
            cooked: [
              "Panqueca de 3 ovos + 30g aveia + 1 banana (100g)",
              "Café puro ou c/ adoçante"
            ],
            raw: [
              "3 ovos + 30g aveia em flocos + 1 banana amassada na frigideira",
              "Café coado s/ açúcar"
            ]
          },
          ela: {
            kcal: 320,
            protein: 16,
            cooked: [
              "Panqueca de 2 ovos + 20g aveia + 1 banana pequena (70g)",
              "Café puro ou c/ adoçante"
            ],
            raw: [
              "2 ovos + 20g aveia em flocos + 1 banana pequena amassada na frigideira",
              "Café coado s/ açúcar"
            ]
          }
        }
      ]
    },
    {
      id: "almoco",
      timeLabel: "12:00",
      title: "Almoço (Marmita 1)",
      prepTime: "5 min (frigideira)",
      tip: "Tempere a salada com limão, vinagre, sal e orégano. No preparo, use apenas 1 colher de chá de óleo por porção.",
      options: [
        {
          id: "almoco_frango",
          label: "Frango desfiado",
          ele: {
            kcal: 705,
            protein: 66,
            cooked: [
              "260g arroz cozido",
              "180g peito de frango desfiado",
              "150g legumes/salada (repolho, cenoura, abóbora ou chuchu)"
            ],
            raw: [
              "~100g arroz cru",
              "~235g peito de frango cru",
              "~180g legumes crus variados"
            ]
          },
          ela: {
            kcal: 450,
            protein: 40,
            cooked: [
              "160g arroz cozido",
              "110g peito de frango desfiado",
              "120g legumes/salada"
            ],
            raw: [
              "~60g arroz cru",
              "~145g peito de frango cru",
              "~145g legumes crus variados"
            ]
          }
        },
        {
          id: "almoco_acem",
          label: "Acém moído",
          ele: {
            kcal: 795,
            protein: 57,
            cooked: [
              "260g arroz cozido",
              "180g acém limpo moído refogado",
              "150g legumes/salada"
            ],
            raw: [
              "~100g arroz cru",
              "~235g acém bovino limpo moído cru",
              "~180g legumes crus variados"
            ]
          },
          ela: {
            kcal: 505,
            protein: 35,
            cooked: [
              "160g arroz cozido",
              "110g acém limpo moído refogado",
              "120g legumes/salada"
            ],
            raw: [
              "~60g arroz cru",
              "~145g acém bovino limpo moído cru",
              "~145g legumes crus variados"
            ]
          }
        },
        {
          id: "almoco_lombo",
          label: "Lombo suíno",
          ele: {
            kcal: 765,
            protein: 62,
            cooked: [
              "260g arroz cozido",
              "180g lombo suíno assado em fatias",
              "150g legumes/salada"
            ],
            raw: [
              "~100g arroz cru",
              "~235g lombo suíno limpo cru",
              "~180g legumes crus variados"
            ]
          },
          ela: {
            kcal: 485,
            protein: 38,
            cooked: [
              "160g arroz cozido",
              "110g lombo suíno assado",
              "120g legumes/salada"
            ],
            raw: [
              "~60g arroz cru",
              "~145g lombo suíno limpo cru",
              "~145g legumes crus variados"
            ]
          }
        }
      ]
    },
    {
      id: "lanche",
      timeLabel: "16:30",
      title: "Lanche / pré-treino",
      prepTime: "5 min",
      tip: "Substitui suplementos usando comida comum. Se estiver no trabalho sem liquidificador, leve a opção de sanduíche de frango.",
      options: [
        {
          id: "lanche_vitamina",
          label: "Vitamina + ovos",
          ele: {
            kcal: 600,
            protein: 31,
            cooked: [
              "250ml leite semidesnatado + 40g aveia + 1 banana (100g) + 15g amendoim",
              "2 ovos cozidos"
            ],
            raw: [
              "Bater 250ml leite semidesnatado + 40g aveia + 1 banana (100g) + 15g amendoim",
              "2 ovos inteiros cozidos"
            ]
          },
          ela: {
            kcal: 445,
            protein: 21,
            cooked: [
              "200ml leite semidesnatado + 35g aveia + 1 banana média (90g) + 10g amendoim",
              "1 ovo cozido"
            ],
            raw: [
              "Bater 200ml leite semidesnatado + 35g aveia + 1 banana média (90g) + 10g amendoim",
              "1 ovo inteiro cozido"
            ]
          }
        },
        {
          id: "lanche_sanduiche",
          label: "Sanduíche p/ levar",
          ele: {
            kcal: 460,
            protein: 38,
            cooked: [
              "2 fatias pão de forma + 90g frango desfiado",
              "1 banana média (100g) + 15g amendoim"
            ],
            raw: [
              "2 fatias pão de forma + ~120g frango cru cozido",
              "1 banana (100g) + 15g amendoim torrado"
            ]
          },
          ela: {
            kcal: 330,
            protein: 28,
            cooked: [
              "2 fatias pão de forma + 70g frango desfiado",
              "1 banana média (90g)"
            ],
            raw: [
              "2 fatias pão de forma + ~95g frango cru cozido",
              "1 banana média (90g)"
            ]
          }
        }
      ]
    },
    {
      id: "jantar",
      timeLabel: "20:30",
      title: "Jantar (Marmita 2)",
      prepTime: "5 min (frigideira)",
      tip: "Alternar entre arroz, mandioca e macarrão ajuda a variar a semana mantendo o total calórico.",
      options: [
        {
          id: "jantar_arroz",
          label: "Arroz e legumes",
          ele: {
            kcal: 650,
            protein: 62,
            cooked: [
              "230g arroz cozido",
              "170g proteína pronta (frango, sobrecoxa s/ pele, lombo ou acém)",
              "150g legumes/salada"
            ],
            raw: [
              "~88g arroz cru",
              "~220g carne/frango cru",
              "~180g legumes crus"
            ]
          },
          ela: {
            kcal: 430,
            protein: 39,
            cooked: [
              "150g arroz cozido",
              "105g proteína pronta (frango, sobrecoxa s/ pele, lombo ou acém)",
              "120g legumes/salada"
            ],
            raw: [
              "~58g arroz cru",
              "~135g carne/frango cru",
              "~145g legumes crus"
            ]
          }
        },
        {
          id: "jantar_mandioca",
          label: "Mandioca / batata-doce",
          ele: {
            kcal: 705,
            protein: 57,
            cooked: [
              "280g mandioca ou batata-doce cozida",
              "170g proteína pronta",
              "150g legumes/salada"
            ],
            raw: [
              "~305g mandioca descascada ou batata-doce crua",
              "~220g carne/frango cru",
              "~180g legumes crus"
            ]
          },
          ela: {
            kcal: 465,
            protein: 35,
            cooked: [
              "180g mandioca ou batata-doce cozida",
              "105g proteína pronta",
              "120g legumes/salada"
            ],
            raw: [
              "~195g mandioca descascada ou batata-doce crua",
              "~135g carne/frango cru",
              "~145g legumes crus"
            ]
          }
        },
        {
          id: "jantar_macarrao",
          label: "Macarrão",
          ele: {
            kcal: 690,
            protein: 66,
            cooked: [
              "230g macarrão cozido",
              "170g acém moído refogado ou frango",
              "150g legumes/salada"
            ],
            raw: [
              "~95g macarrão cru",
              "~220g acém moído ou frango cru",
              "~180g legumes crus"
            ]
          },
          ela: {
            kcal: 470,
            protein: 42,
            cooked: [
              "160g macarrão cozido",
              "105g acém moído ou frango",
              "120g legumes/salada"
            ],
            raw: [
              "~66g macarrão cru",
              "~135g acém moído ou frango cru",
              "~145g legumes crus"
            ]
          }
        }
      ]
    }
  ],

  periods: [
    {
      id: "semana",
      label: "1 semana (7d)",
      sublabel: "14/12 a 20/12",
      days: 7
    },
    {
      id: "restante_mes",
      label: "Fim do mês (18d)",
      sublabel: "14/12 a 31/12",
      days: 18
    },
    {
      id: "mes_cheio",
      label: "Mês cheio (30d)",
      sublabel: "Base R$ 986,50",
      days: 30
    }
  ],

  categories: [
    { id: "proteinas", label: "Carnes e ovos", icon: "", group: "food" },
    { id: "graos", label: "Grãos, cuscuz e raízes", icon: "", group: "food" },
    { id: "laticinios", label: "Leite, aveia e lanche", icon: "", group: "food" },
    { id: "hortifruti", label: "Frutas, legumes e feira", icon: "", group: "food" },
    { id: "cozinha", label: "Básico de cozinha (café, óleo, sal)", icon: "", group: "kitchen" },
    { id: "mudanca_limpeza", label: "Kit mudança: limpeza (30+ dias)", icon: "", group: "movein" },
    { id: "mudanca_higiene", label: "Kit mudança: higiene pessoal", icon: "", group: "movein" },
    { id: "mudanca_utensilios", label: "Kit mudança: potes e balança", icon: "", group: "movein" }
  ],

  markets: [
    { id: "atacadao", label: "Atacadão (Riachuelo)", shortLabel: "Atacadão", icon: "" },
    { id: "acougue_oferta", label: "Taí Max / Irmãos (Oferta)", shortLabel: "Açougue oferta", icon: "" },
    { id: "feira", label: "Feirão / Feira livre", shortLabel: "Feira livre", icon: "" },
    { id: "granel", label: "Loja a granel", shortLabel: "A granel", icon: "" }
  ],

  shoppingItems: [
    // alimentação
    {
      id: "peito_frango",
      name: "Peito de frango (pct congelado atacado ou c/ osso)",
      category: "proteinas",
      market: "atacadao",
      unit: "kg",
      unitPrice: 12.50,
      qty: { semana: 3, restante_mes: 7.5, mes_cheio: 12.5 },
      step: 0.5,
      weeklyFresh: false,
      note: "Pacote fechado de atacado ou peito com osso sai mais em conta que bandeja."
    },
    {
      id: "sobrecoxa_lombo",
      name: "Sobrecoxa de frango (s/ pele) ou Lombo suíno magro",
      category: "proteinas",
      market: "acougue_oferta",
      unit: "kg",
      unitPrice: 15.00,
      qty: { semana: 1, restante_mes: 2.5, mes_cheio: 4 },
      step: 0.5,
      weeklyFresh: true,
      note: "Lombo suíno é corte magro e custa menos da metade da carne bovina."
    },
    {
      id: "acem_moido",
      name: "Acém bovino limpo moído (dia de oferta)",
      category: "proteinas",
      market: "acougue_oferta",
      unit: "kg",
      unitPrice: 26.00,
      qty: { semana: 1, restante_mes: 2.5, mes_cheio: 4 },
      step: 0.5,
      weeklyFresh: true,
      note: "Pedir para limpar a gordura visível e moer na hora."
    },
    {
      id: "ovos_30",
      name: "Ovos grandes (cartela com 30 unidades)",
      category: "proteinas",
      market: "atacadao",
      unit: "cartela 30 un",
      unitPrice: 18.50,
      qty: { semana: 2, restante_mes: 5, mes_cheio: 8 },
      step: 1,
      weeklyFresh: false,
      note: "Cartela de 30 no atacarejo sai cerca de R$ 0,62 por unidade."
    },
    {
      id: "arroz",
      name: "Arroz branco ou parboilizado tipo 1",
      category: "graos",
      market: "atacadao",
      unit: "kg",
      unitPrice: 4.60,
      qty: { semana: 2.5, restante_mes: 6, mes_cheio: 9 },
      step: 1,
      weeklyFresh: false,
      note: "Pacote de 5 kg fica em torno de R$ 23,00."
    },
    {
      id: "flocao_cuscuz",
      name: "Flocão de milho para cuscuz (500g)",
      category: "graos",
      market: "atacadao",
      unit: "pct 500g",
      unitPrice: 2.20,
      qty: { semana: 2, restante_mes: 5, mes_cheio: 8 },
      step: 1,
      weeklyFresh: false,
      note: "Rende bastante no café da manhã e dá boa saciedade."
    },
    {
      id: "pao_forma",
      name: "Pão de forma tradicional ou integral",
      category: "graos",
      market: "acougue_oferta",
      unit: "pct",
      unitPrice: 7.50,
      qty: { semana: 1, restante_mes: 2, mes_cheio: 4 },
      step: 1,
      weeklyFresh: true,
      note: "Para variar o café ou fazer sanduíche de frango."
    },
    {
      id: "macarrao",
      name: "Macarrão espaguete ou parafuso (500g)",
      category: "graos",
      market: "atacadao",
      unit: "pct 500g",
      unitPrice: 4.00,
      qty: { semana: 1, restante_mes: 2, mes_cheio: 3 },
      step: 1,
      weeklyFresh: false,
      note: "Alternativa rápida para o jantar."
    },
    {
      id: "mandioca_batata",
      name: "Mandioca descascada ou batata-doce",
      category: "graos",
      market: "feira",
      unit: "kg",
      unitPrice: 4.50,
      qty: { semana: 1.5, restante_mes: 3.5, mes_cheio: 6 },
      step: 0.5,
      weeklyFresh: true,
      note: "Mandioca na feira é fresca e congela bem depois de cozida."
    },
    {
      id: "aveia_granel",
      name: "Aveia em flocos (a granel)",
      category: "laticinios",
      market: "granel",
      unit: "kg",
      unitPrice: 13.00,
      qty: { semana: 0.6, restante_mes: 1.5, mes_cheio: 2.5 },
      step: 0.5,
      weeklyFresh: false,
      note: "Por peso sai bem mais barato que caixinhas de mercado."
    },
    {
      id: "amendoim_pasta",
      name: "Amendoim torrado s/ pele ou pasta econômica (500g)",
      category: "laticinios",
      market: "granel",
      unit: "pct 500g",
      unitPrice: 16.00,
      qty: { semana: 0.5, restante_mes: 1, mes_cheio: 1.5 },
      step: 0.5,
      weeklyFresh: false,
      note: "15g na vitamina já resolvem a parte de gordura boa."
    },
    {
      id: "leite_uht",
      name: "Leite UHT integral ou semidesnatado",
      category: "laticinios",
      market: "atacadao",
      unit: "L",
      unitPrice: 5.75,
      qty: { semana: 3, restante_mes: 8, mes_cheio: 13 },
      step: 1,
      weeklyFresh: false,
      note: "Fardo fechado no atacarejo garante o menor preço por litro."
    },
    {
      id: "frutas_feira",
      name: "Frutas da estação (banana, mamão, laranja)",
      category: "hortifruti",
      market: "feira",
      unit: "kit semanal",
      unitPrice: 22.00,
      qty: { semana: 1, restante_mes: 2.5, mes_cheio: 4 },
      step: 0.5,
      weeklyFresh: true,
      note: "Comprar 1 kit por semana na feira para não estragar."
    },
    {
      id: "legumes_feira",
      name: "Legumes e verduras (repolho, cenoura, abóbora, chuchu, tomate, cebola, alho)",
      category: "hortifruti",
      market: "feira",
      unit: "kit semanal",
      unitPrice: 25.00,
      qty: { semana: 1, restante_mes: 2.5, mes_cheio: 4 },
      step: 0.5,
      weeklyFresh: true,
      note: "Repolho, cenoura, abóbora e chuchu rendem bem na semana."
    },

    // cozinha
    {
      id: "oleo_soja",
      name: "Óleo de soja (900 ml)",
      category: "cozinha",
      market: "atacadao",
      unit: "frasco",
      unitPrice: 7.00,
      qty: { semana: 1, restante_mes: 1, mes_cheio: 1 },
      step: 1,
      weeklyFresh: false,
      note: "Dura o mês todo medindo 1 colher de chá por refeição."
    },
    {
      id: "vinagre",
      name: "Vinagre de álcool ou maçã (750 ml)",
      category: "cozinha",
      market: "atacadao",
      unit: "frasco",
      unitPrice: 4.00,
      qty: { semana: 1, restante_mes: 1, mes_cheio: 1 },
      step: 1,
      weeklyFresh: false,
      note: "Para saladas com limão e tempero de carnes."
    },
    {
      id: "sal",
      name: "Sal refinado (1 kg)",
      category: "cozinha",
      market: "atacadao",
      unit: "pct 1kg",
      unitPrice: 3.00,
      qty: { semana: 1, restante_mes: 1, mes_cheio: 1 },
      step: 1,
      weeklyFresh: false,
      note: "Dura vários meses."
    },
    {
      id: "temperos_granel",
      name: "Temperos secos a granel (colorau/páprica, açafrão, orégano, pimenta)",
      category: "cozinha",
      market: "granel",
      unit: "kit",
      unitPrice: 13.00,
      qty: { semana: 1, restante_mes: 1, mes_cheio: 1 },
      step: 1,
      weeklyFresh: false,
      note: "Por peso sai bem mais barato que potinhos prontos."
    },
    {
      id: "cafe_po",
      name: "Café em pó tradicional (500g)",
      category: "cozinha",
      market: "atacadao",
      unit: "pct 500g",
      unitPrice: 19.00,
      qty: { semana: 1, restante_mes: 2, mes_cheio: 2 },
      step: 1,
      weeklyFresh: false,
      note: "1 pacote dura de 10 a 15 dias para o casal."
    },
    {
      id: "acucar_adocante",
      name: "Açúcar (1 kg) ou adoçante líquido",
      category: "cozinha",
      market: "atacadao",
      unit: "un",
      unitPrice: 6.00,
      qty: { semana: 1, restante_mes: 1, mes_cheio: 1 },
      step: 1,
      weeklyFresh: false,
      note: "Para emagrecimento, dar preferência ao adoçante ou café puro."
    },

    // kit mudanca
    {
      id: "detergente",
      name: "Detergente líquido (500 ml)",
      category: "mudanca_limpeza",
      market: "atacadao",
      unit: "un",
      unitPrice: 2.00,
      qty: { semana: 3, restante_mes: 3, mes_cheio: 3 },
      step: 1,
      weeklyFresh: false,
      note: "3 unidades duram o mês."
    },
    {
      id: "esponja",
      name: "Esponja de louça (pacote)",
      category: "mudanca_limpeza",
      market: "atacadao",
      unit: "pct",
      unitPrice: 3.00,
      qty: { semana: 1, restante_mes: 1, mes_cheio: 1 },
      step: 1,
      weeklyFresh: false,
      note: ""
    },
    {
      id: "sabao_po",
      name: "Sabão em pó sachê econômico (1,6 kg)",
      category: "mudanca_limpeza",
      market: "atacadao",
      unit: "pct",
      unitPrice: 15.00,
      qty: { semana: 1, restante_mes: 1, mes_cheio: 1 },
      step: 1,
      weeklyFresh: false,
      note: ""
    },
    {
      id: "amaciante",
      name: "Amaciante de roupas (2 L)",
      category: "mudanca_limpeza",
      market: "atacadao",
      unit: "frasco 2L",
      unitPrice: 9.00,
      qty: { semana: 1, restante_mes: 1, mes_cheio: 1 },
      step: 1,
      weeklyFresh: false,
      note: ""
    },
    {
      id: "agua_sanitaria",
      name: "Água sanitária (2 L)",
      category: "mudanca_limpeza",
      market: "atacadao",
      unit: "frasco 2L",
      unitPrice: 6.00,
      qty: { semana: 1, restante_mes: 1, mes_cheio: 1 },
      step: 1,
      weeklyFresh: false,
      note: "Serve também para higienizar folhas diluída em água."
    },
    {
      id: "desinfetante",
      name: "Desinfetante (2 L)",
      category: "mudanca_limpeza",
      market: "atacadao",
      unit: "frasco 2L",
      unitPrice: 7.00,
      qty: { semana: 1, restante_mes: 1, mes_cheio: 1 },
      step: 1,
      weeklyFresh: false,
      note: ""
    },
    {
      id: "multiuso_alcool",
      name: "Multiuso e álcool 70%",
      category: "mudanca_limpeza",
      market: "atacadao",
      unit: "kit",
      unitPrice: 9.00,
      qty: { semana: 1, restante_mes: 1, mes_cheio: 1 },
      step: 1,
      weeklyFresh: false,
      note: ""
    },
    {
      id: "sacos_lixo",
      name: "Sacos de lixo (rolos 30L / 50L)",
      category: "mudanca_limpeza",
      market: "atacadao",
      unit: "rolo",
      unitPrice: 5.00,
      qty: { semana: 2, restante_mes: 2, mes_cheio: 2 },
      step: 1,
      weeklyFresh: false,
      note: ""
    },
    {
      id: "papel_higienico",
      name: "Papel higiênico (fardo 12 rolos)",
      category: "mudanca_higiene",
      market: "atacadao",
      unit: "fardo",
      unitPrice: 16.00,
      qty: { semana: 1, restante_mes: 1, mes_cheio: 1 },
      step: 1,
      weeklyFresh: false,
      note: ""
    },
    {
      id: "sabonetes",
      name: "Sabonetes (pacote c/ 6 un)",
      category: "mudanca_higiene",
      market: "atacadao",
      unit: "kit 6 un",
      unitPrice: 11.00,
      qty: { semana: 1, restante_mes: 1, mes_cheio: 1 },
      step: 1,
      weeklyFresh: false,
      note: ""
    },
    {
      id: "creme_dental",
      name: "Creme dental",
      category: "mudanca_higiene",
      market: "atacadao",
      unit: "un",
      unitPrice: 4.00,
      qty: { semana: 2, restante_mes: 2, mes_cheio: 2 },
      step: 1,
      weeklyFresh: false,
      note: ""
    },
    {
      id: "shampoo_cond",
      name: "Kit shampoo e condicionador",
      category: "mudanca_higiene",
      market: "atacadao",
      unit: "kit",
      unitPrice: 20.00,
      qty: { semana: 1, restante_mes: 1, mes_cheio: 1 },
      step: 1,
      weeklyFresh: false,
      note: ""
    },
    {
      id: "desodorante",
      name: "Desodorante",
      category: "mudanca_higiene",
      market: "atacadao",
      unit: "un",
      unitPrice: 9.00,
      qty: { semana: 2, restante_mes: 2, mes_cheio: 2 },
      step: 1,
      weeklyFresh: false,
      note: ""
    },
    {
      id: "potes_marmita",
      name: "Potes plásticos p/ marmita (freezer, pct 10 a 12 un)",
      category: "mudanca_utensilios",
      market: "atacadao",
      unit: "pct",
      unitPrice: 22.00,
      qty: { semana: 1, restante_mes: 1, mes_cheio: 1 },
      step: 1,
      weeklyFresh: false,
      note: "Compra única para montar as marmitas da semana."
    },
    {
      id: "balanca_cozinha",
      name: "Balança digital simples de cozinha",
      category: "mudanca_utensilios",
      market: "atacadao",
      unit: "un",
      unitPrice: 25.00,
      qty: { semana: 1, restante_mes: 1, mes_cheio: 1 },
      step: 1,
      weeklyFresh: false,
      note: "Compra única para acertar as porções dele e dela."
    }
  ],

  mealPrepSteps: [
    {
      id: "step_1",
      time: "00:00 - 00:15",
      title: "1. Peito de frango e arroz no fogo",
      desc: "Coloque o peito de frango para cozinhar na pressão com alho, cebola, colorau/páprica e açafrão enquanto prepara o arroz em panela grande."
    },
    {
      id: "step_2",
      time: "00:15 - 00:35",
      title: "2. Desfiar o frango na própria panela",
      desc: "Escorra o caldo do frango cozido, tampe a panela de pressão e sacuda por 10 segundos até desfiar por completo."
    },
    {
      id: "step_3",
      time: "00:35 - 00:55",
      title: "3. Segunda proteína (acém ou lombo) e arroz",
      desc: "Enquanto o arroz cozinha, refogue o acém limpo moído ou asse o lombo suíno/sobrecoxa para variar os jantares."
    },
    {
      id: "step_4",
      time: "00:55 - 01:15",
      title: "4. Legumes, mandioca/macarrão e ovos cozidos",
      desc: "Cozinhe a mandioca (ou macarrão), refogue repolho, cenoura, abóbora ou chuchu e deixe 6 a 9 ovos cozidos com casca na geladeira."
    },
    {
      id: "step_5",
      time: "01:15 - 01:30",
      title: "5. Pesagem e congelamento",
      desc: "Enfileire os potes na pia, zere a balança com a tara e pese as porções dele e dela. Deixe esfriar antes de tampar e leve de quarta a sexta ao freezer."
    }
  ],

  marketsDirectory: [
    {
      id: "atacadao",
      badge: "Secos, ovos e limpeza",
      title: "Atacadão Ji-Paraná",
      locations: ["Av. Transcontinental, 2799 - Bairro Riachuelo"],
      strategy: "Melhor custo-benefício para compra pesada: arroz 5 kg, flocão de milho, macarrão, óleo, café, cartelas com 30 ovos, leite em fardo, pacotes fechados de frango congelado e limpeza/higiene.",
      bestDays: "1x no mês ou quinzenal p/ ovos e leite",
      links: []
    },
    {
      id: "acougue_oferta",
      badge: "Açougue e encarte",
      title: "Supermercado Taí Max e Irmãos Gonçalves",
      locations: [
        "Taí Max: Av. Marechal Rondon, 3017 (2 de Abril) · T-14 (Cafezinho) · T-4 e T-23 (Nova Brasília)",
        "Irmãos Gonçalves: Av. Marechal Rondon, 1793 (1º Distrito) · Av. das Seringueiras, 1201 (2º Distrito)",
        "Alternativas de bairro: Jeedá (Av. Transcontinental - Centro) e São João (Av. Brasil - Nova Brasília)"
      ],
      strategy: "Consulte os encartes antes de sair. Deixe acém moído e lombo suíno para os dias de oferta do açougue e use os dias verdes para completar frutas e verduras.",
      bestDays: "Conferir encarte da semana",
      links: [
        { label: "Taí Max Online", url: "https://www.taimaxonline.com.br" },
        { label: "Encarte Irmãos Gonçalves", url: "https://conteudo.irmaosgoncalves.com.br/folheto/" }
      ]
    },
    {
      id: "feira",
      badge: "Hortifrúti e raízes",
      title: "Feirão do Produtor e Feiras Livres",
      locations: [
        "Feirão do Produtor Robson Guimarães: Av. Marechal Rondon, 1322 - 2 de Abril (Qua tarde/noite, Qui dia todo, Sex manhã)",
        "Feira Livre Quarta: Av. das Seringueiras (T-14)",
        "Feira Livre Sábado: Rua Imburana (T-21)",
        "Feira Livre Domingo: Rua Castelo Branco (T-1, em frente ao CTPM Tiradentes)"
      ],
      strategy: "Compre banana, mamão, mandioca descascada, batata-doce, repolho, abóbora, chuchu e cheiro-verde direto do produtor. Perto do fim da feira costuma haver desconto.",
      bestDays: "1x por semana",
      links: []
    },
    {
      id: "granel",
      badge: "Aveia, amendoim e temperos",
      title: "Lojas de Produtos Naturais a Granel",
      locations: [
        "Nutriever: Rua Missão Gunnar Vingren (T-4), Nova Brasília",
        "Sementeira: Bairro Vila Jotão",
        "Nutrivitta: Rua Norte Sul, 386"
      ],
      strategy: "Comprar aveia em flocos, amendoim torrado, páprica, açafrão, orégano e pimenta por peso sai metade do preço de supermercado.",
      bestDays: "1x por mês ou a cada 20 dias",
      links: []
    }
  ]
};
