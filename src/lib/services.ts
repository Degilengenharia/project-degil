export type ServicePageData = {
  slug: string
  title: string
  metaTitle: string
  metaDescription: string
  tag: string
  lead: string
  whenTitle: string
  when: string[]
  includesTitle: string
  includes: string[]
  faq: { q: string; a: string }[]
  cta: { label: string; message: string; schedule?: boolean }
  closing?: { title: string; text: string }
  related?: { label: string; href: string }[]
}

export const servicePages: ServicePageData[] = [
  {
    slug: "vistoria-de-locacao",
    title: "Vistoria de locação em Porto Alegre e região metropolitana",
    metaTitle: "Vistoria de locação em Porto Alegre e região | Laudo em até 24h | Degil Engenharia",
    metaDescription:
      "Vistoria de entrada, saída e revistoria de imóveis para aluguel, com fotos e vídeos de todos os ambientes e laudo em até 24 horas. Para imobiliárias, proprietários e inquilinos.",
    tag: "Vistorias de imóvel",
    lead:
      "O registro completo do estado do imóvel na entrada e na saída do inquilino, com fotos e vídeos de cada ambiente. Assim o aluguel começa e termina sem discussão.",
    whenTitle: "Quando fazer",
    when: [
      "Antes de entregar as chaves a um novo inquilino",
      "Na devolução do imóvel, para comparar com a vistoria de entrada",
      "Na revistoria, depois que o inquilino faz os reparos apontados",
      "Quando o imóvel volta para o proprietário ou troca de imobiliária",
    ],
    includesTitle: "O que a vistoria registra",
    includes: [
      "Fotos e vídeos de todos os ambientes, inclusive área externa",
      "Pisos, paredes, tetos e pintura, ambiente por ambiente",
      "Portas, janelas, fechaduras e armários testados",
      "Tomadas, interruptores, chuveiro, torneiras, ralos e descargas",
      "Móveis e itens do imóvel mobiliado, um a um",
      "Na saída, cada ponto comparado com a vistoria de entrada",
      "Laudo pronto em até 24 horas, com link para o inquilino acompanhar",
    ],
    faq: [
      {
        q: "Em quanto tempo recebo o laudo?",
        a: "Em até 24 horas depois da vistoria. O laudo chega por link, com as fotos e os vídeos de cada ambiente.",
      },
      {
        q: "Alguém precisa acompanhar a vistoria?",
        a: "Não é obrigatório. Basta combinar onde estará a chave. Se o proprietário ou o inquilino quiser acompanhar, informe o nome e o telefone no agendamento.",
      },
      {
        q: "Como o inquilino contesta a vistoria?",
        a: "Pelo link do próprio laudo, dentro do prazo do contrato. Analisamos cada ponto e registramos a resposta.",
      },
      {
        q: "Vocês atendem imobiliárias?",
        a: "Sim, a maior parte das nossas vistorias de locação é para imobiliárias. A equipe agenda pelo sistema, acompanha cada vistoria e recebe o laudo pronto para enviar ao inquilino.",
      },
      {
        q: "Quanto custa?",
        a: "Depende da metragem do imóvel, se é mobiliado e se tem área externa. Informe esses dados no agendamento ou pelo WhatsApp e respondemos com o valor.",
      },
    ],
    cta: {
      label: "Agendar vistoria",
      message: "Olá! Vim pelo site e quero agendar uma vistoria de locação.",
      schedule: true,
    },
    closing: {
      title: "Agende a sua vistoria",
      text: "Agende on-line informando o endereço, a metragem e onde estará a chave. Se preferir, fale com a gente pelo WhatsApp.",
    },
    related: [{ label: "Vistoria de apartamento novo, na entrega das chaves", href: "/vistoria-de-apartamento-novo" }],
  },
  {
    slug: "vistoria-de-apartamento-novo",
    title: "Vistoria de apartamento novo em Porto Alegre e região metropolitana",
    metaTitle: "Vistoria de apartamento novo em Porto Alegre e região | Degil Engenharia",
    metaDescription:
      "Engenheiro civil acompanha a entrega das chaves e registra os defeitos antes de você assinar o termo de recebimento. Porto Alegre e região metropolitana.",
    tag: "Vistorias de imóvel",
    lead:
      "Antes de assinar o termo de recebimento, um engenheiro civil percorre o apartamento com você e registra tudo o que a construtora precisa corrigir.",
    whenTitle: "Quando contratar",
    when: [
      "Vai receber as chaves de um imóvel comprado na planta",
      "A construtora marcou a vistoria de entrega",
      "Já recebeu o imóvel e apareceram defeitos dentro da garantia",
    ],
    includesTitle: "O que a vistoria verifica",
    includes: [
      "Pisos, paredes e tetos: nível, prumo, fissuras e acabamento",
      "Portas e janelas: abertura, fechamento, vedação e ferragens",
      "Tomadas e interruptores testados um a um",
      "Quadro de luz: circuitos identificados, cada disjuntor desligando o circuito certo e teste do botão do DR",
      "Torneiras, ralos, descargas e caimento dos pisos molhados",
      "Sinais de umidade e infiltração",
      "Conferência com o memorial descritivo do contrato",
      "Relatório com fotos de cada pendência, para entregar à construtora",
    ],
    faq: [
      {
        q: "Quando devo marcar a vistoria?",
        a: "Assim que a construtora informar a data da vistoria de entrega. Separe o memorial descritivo do contrato para levar no dia.",
      },
      {
        q: "O que acontece se a vistoria encontrar defeitos?",
        a: "As pendências ficam registradas no termo de vistoria e a construtora faz os reparos. Não assine o recebimento sem registrar o que foi encontrado.",
      },
      {
        q: "Quanto custa?",
        a: "Depende da metragem e do tipo de imóvel. Mande esses dados no WhatsApp e respondemos com o valor. A primeira análise do caso é gratuita e sem compromisso.",
      },
    ],
    cta: {
      label: "Agendar vistoria de entrega",
      message: "Olá! Vim pelo site e vou receber um apartamento novo. Quero uma vistoria de entrega das chaves.",
    },
  },
  {
    slug: "regularizacao-de-imovel",
    title: "Regularização de imóvel em Porto Alegre",
    metaTitle: "Regularização de imóvel, habite-se e averbação em Porto Alegre | Degil Engenharia",
    metaDescription:
      "Obra sem aprovação, habite-se e averbação da construção na matrícula, com ART. Porto Alegre e região metropolitana.",
    tag: "Regularização e avaliação",
    lead:
      "Construção que não está na matrícula impede financiamento e trava venda e inventário. A Degil cuida da regularização na prefeitura e no registro de imóveis.",
    whenTitle: "Quando você precisa",
    when: [
      "Construiu ou ampliou sem aprovação da prefeitura",
      "Precisa do habite-se",
      "A construção não está averbada na matrícula",
      "Vai vender, financiar ou fazer inventário",
      "Quer desmembrar ou unificar lotes",
      "O comércio precisa da documentação do ponto",
    ],
    includesTitle: "O que a Degil faz",
    includes: [
      "Análise da situação do imóvel na prefeitura e no registro",
      "Levantamento e projeto da construção existente",
      "Aprovação da obra na prefeitura",
      "Habite-se e averbação da construção na matrícula",
      "Desdobro e unificação de lotes",
      "ART do engenheiro responsável",
    ],
    faq: [
      {
        q: "Quanto tempo leva?",
        a: "Depende da prefeitura e do que falta regularizar. Depois da análise do imóvel, passamos uma estimativa de prazo.",
      },
      {
        q: "Quais cidades vocês atendem?",
        a: "Porto Alegre, Canoas, Esteio, Cachoeirinha, Gravataí, Alvorada e Viamão. Para outras cidades, consulte pelo WhatsApp.",
      },
      {
        q: "Quanto custa?",
        a: "Depende da área construída e do que precisa ser feito. Mande a matrícula, o endereço e fotos da construção no WhatsApp para uma primeira análise, gratuita e sem compromisso.",
      },
    ],
    cta: {
      label: "Consultar meu imóvel",
      message: "Olá! Vim pelo site e quero regularizar um imóvel.",
    },
  },
  {
    slug: "laudo-de-infiltracao",
    title: "Laudo de infiltração em Porto Alegre",
    metaTitle: "Laudo de infiltração e umidade em Porto Alegre | Degil Engenharia",
    metaDescription:
      "Engenharia diagnóstica: engenheiro civil encontra a origem da infiltração, mostra a gravidade e indica o conserto. Laudo com ART, aceito em acordos, seguros e processos.",
    tag: "Engenharia diagnóstica",
    lead:
      "Mancha, mofo, tinta descascando ou água pingando do teto. O laudo encontra de onde vem a água, mostra a gravidade e indica como resolver.",
    whenTitle: "Quando pedir o laudo",
    when: [
      "A infiltração vem do apartamento de cima",
      "Entra água pela parede, pela janela ou pela laje",
      "O mofo volta mesmo depois de pintar",
      "Há discussão com vizinho, condomínio ou construtora sobre quem paga",
      "O caso vai para o seguro ou para processo",
    ],
    includesTitle: "O que o laudo traz",
    includes: [
      "Inspeção no local, com medições e instrumentos",
      "Origem provável da água",
      "Gravidade do problema e riscos",
      "Solução recomendada para o conserto",
      "Laudo assinado por engenheiro civil, com ART",
    ],
    faq: [
      {
        q: "Quem paga a infiltração que vem do vizinho de cima?",
        a: "Normalmente, quem é responsável pelo ponto de onde a água sai. Por isso o laudo começa encontrando a origem: é ela que resolve a discussão.",
      },
      {
        q: "O laudo serve para processo ou seguro?",
        a: "Sim. O laudo é assinado por engenheiro civil, com ART, e pode ser usado em acordos, seguros e processos.",
      },
      {
        q: "Quanto custa?",
        a: "Depende do tamanho do problema e do imóvel. Mande fotos, vídeos e um relato da infiltração no WhatsApp. A primeira análise é gratuita e sem compromisso.",
      },
    ],
    cta: {
      label: "Mandar fotos da infiltração",
      message: "Olá! Vim pelo site e tenho um problema de infiltração. Vou mandar fotos, vídeos e contar o que está acontecendo.",
    },
    related: [{ label: "Engenharia diagnóstica: rachaduras, estrutura e defeitos de construção", href: "/engenharia-diagnostica" }],
  },
  {
    slug: "art-de-reforma",
    title: "ART e plano de reforma de apartamento",
    metaTitle: "ART e plano de reforma de apartamento (NBR 16280) em Porto Alegre | Degil Engenharia",
    metaDescription:
      "Plano de reforma e ART para entregar ao síndico antes da obra, conforme a NBR 16280. Porto Alegre e região metropolitana.",
    tag: "Condomínios e reformas",
    lead:
      "Antes de reformar o apartamento, o condomínio pede o plano de reforma assinado por engenheiro ou arquiteto. A Degil prepara o plano e emite a ART.",
    whenTitle: "Quando você precisa",
    when: [
      "Vai derrubar ou abrir uma parede",
      "Vai trocar piso ou revestimento, ou mexer na parte hidráulica ou elétrica",
      "O síndico pediu a ART ou o plano de reforma",
      "O condomínio parou a obra por falta de documento",
    ],
    includesTitle: "O que a Degil faz",
    includes: [
      "Visita ao apartamento para entender a obra",
      "Plano de reforma conforme a NBR 16280",
      "ART do engenheiro responsável",
      "Orientação sobre o que não pode ser mexido na estrutura do prédio",
    ],
    faq: [
      {
        q: "Toda reforma precisa de plano e ART?",
        a: "A NBR 16280 pede plano de reforma feito por profissional habilitado, entregue ao síndico antes da obra. Pequenos reparos de manutenção normalmente ficam de fora. Na dúvida, o regulamento do condomínio diz o que ele exige.",
      },
      {
        q: "Em quanto tempo fica pronto?",
        a: "Depende do tamanho da reforma. Combinamos o prazo depois da visita.",
      },
      {
        q: "Quanto custa?",
        a: "Depende do que será feito na reforma. Mande fotos do apartamento e conte a obra no WhatsApp para respondermos com o valor. A primeira análise do caso é gratuita e sem compromisso.",
      },
    ],
    cta: {
      label: "Pedir ART da reforma",
      message: "Olá! Vim pelo site e preciso de ART e plano de reforma para o meu apartamento.",
    },
  },
  {
    slug: "inspecao-predial",
    title: "Inspeção predial em Porto Alegre",
    metaTitle: "Inspeção predial e laudo de marquise em Porto Alegre | Degil Engenharia",
    metaDescription:
      "Laudo Técnico de Inspeção Predial (LTIP) exigido pela Lei Complementar 806/2016, conforme a NBR 16747, e laudo de marquise e sacada. Com ART.",
    tag: "Condomínios e reformas",
    lead:
      "Prédios com mais de cinco anos de Carta de Habitação precisam apresentar à prefeitura o Laudo Técnico de Inspeção Predial. A Degil inspeciona o prédio, faz o laudo e entrega ao síndico um plano de ação.",
    whenTitle: "Quando o condomínio precisa",
    when: [
      "O prédio tem mais de cinco anos de Carta de Habitação",
      "A prefeitura cobrou o laudo de inspeção predial ou o de marquise",
      "O condomínio quer planejar a manutenção e a previsão de gastos",
      "Entrou síndico ou administradora nova e é preciso saber o estado do prédio",
      "Apareceu reboco solto na fachada, infiltração na cobertura ou fissuras na estrutura",
    ],
    includesTitle: "O que a Degil faz",
    includes: [
      "Inspeção da estrutura, da fachada, da cobertura, dos revestimentos e das instalações, conforme a NBR 16747",
      "Problemas classificados por grau de risco e prioridade",
      "Plano de ação para levar à assembleia",
      "Laudo Técnico de Inspeção Predial no modelo da prefeitura, com ART",
      "Laudo de estabilidade de marquise e sacada",
    ],
    faq: [
      {
        q: "Todo prédio precisa do laudo?",
        a: "A Lei Complementar 806/2016 exige o laudo das edificações com mais de cinco anos contados da Carta de Habitação, com algumas exceções previstas na lei. Mande o endereço no WhatsApp e confirmamos se o seu prédio se enquadra.",
      },
      {
        q: "O que acontece se o condomínio não apresentar?",
        a: "A prefeitura pode multar, com valor calculado pela área construída do prédio.",
      },
      {
        q: "Quanto custa?",
        a: "Depende do tamanho do prédio e do que precisa ser inspecionado. Mande o endereço, o número de pavimentos e fotos da fachada no WhatsApp. A primeira análise é gratuita e sem compromisso.",
      },
    ],
    cta: {
      label: "Pedir proposta para o condomínio",
      message: "Olá! Vim pelo site e gostaria de uma proposta de inspeção predial para um condomínio. Vou mandar o endereço e fotos do prédio.",
    },
  },
  {
    slug: "ppci",
    title: "PPCI em Porto Alegre e região metropolitana",
    metaTitle: "PPCI e alvará dos Bombeiros (APPCI) em Porto Alegre | Degil Engenharia",
    metaDescription:
      "Plano de Prevenção e Proteção Contra Incêndio para tirar ou renovar o APPCI no Corpo de Bombeiros do RS. Prédios, condomínios e comércios, com ART.",
    tag: "Condomínios e reformas",
    lead:
      "No Rio Grande do Sul, prédios e comércios precisam do Alvará de Prevenção e Proteção Contra Incêndio (APPCI), emitido pelo Corpo de Bombeiros. A Degil faz o plano, acompanha a análise e orienta até a vistoria.",
    whenTitle: "Quando você precisa",
    when: [
      "Vai abrir um comércio ou mudar a atividade do imóvel",
      "O alvará dos Bombeiros venceu ou está para vencer",
      "O prédio ainda tem PPCI antigo e precisa se adequar à Lei Complementar 14.376/2013",
      "A prefeitura pediu o APPCI para liberar o alvará de funcionamento",
      "Os Bombeiros notificaram o prédio ou o comércio",
    ],
    includesTitle: "O que a Degil faz",
    includes: [
      "Levantamento da edificação e enquadramento: PPCI, PSPCI ou CLCB",
      "Projeto das medidas de segurança contra incêndio",
      "Protocolo e acompanhamento no sistema on-line dos Bombeiros (SOL-CBMRS)",
      "Orientação para a instalação das medidas e para a vistoria",
      "ART do engenheiro responsável",
    ],
    faq: [
      {
        q: "Qual a diferença entre PPCI, PSPCI e CLCB?",
        a: "Depende do tamanho e do risco da edificação. Imóveis de baixa complexidade são licenciados pelo CLCB ou pelo PSPCI, que são mais simples. Os demais precisam do PPCI completo. Na primeira análise dizemos em qual o seu imóvel se enquadra.",
      },
      {
        q: "Preciso do APPCI para o alvará de funcionamento?",
        a: "Sim. A prefeitura só libera o funcionamento com o APPCI ou o CLCB emitido pelos Bombeiros.",
      },
      {
        q: "Quanto custa?",
        a: "Depende da área, da atividade e do risco da edificação. Mande o endereço, a área aproximada, o que funciona no imóvel e fotos no WhatsApp. A primeira análise é gratuita e sem compromisso.",
      },
    ],
    cta: {
      label: "Consultar meu PPCI",
      message: "Olá! Vim pelo site e preciso de PPCI. Vou mandar o endereço, a área e fotos do imóvel.",
    },
  },
  {
    slug: "engenharia-diagnostica",
    title: "Engenharia diagnóstica em Porto Alegre",
    metaTitle: "Engenharia diagnóstica e laudo estrutural em Porto Alegre | Degil Engenharia",
    metaDescription:
      "Laudo de rachaduras, fissuras, problemas na estrutura e defeitos de construção, e laudo cautelar de vizinhança. Engenheiro civil, com ART. Porto Alegre e região metropolitana.",
    tag: "Engenharia diagnóstica",
    lead:
      "Rachadura que aumenta, piso que cedeu, defeito que apareceu depois da entrega. O laudo explica a causa, mostra o quanto é grave e indica como resolver.",
    whenTitle: "Quando pedir o laudo",
    when: [
      "Apareceram rachaduras ou fissuras nas paredes, no teto ou no piso",
      "Desconfia de problema na estrutura: viga, pilar, laje ou fundação",
      "O imóvel novo apresentou defeitos de construção",
      "Há discussão com construtora, condomínio ou vizinho sobre quem é o responsável",
      "Vai começar uma obra ao lado e você quer registrar o estado do seu imóvel antes (laudo cautelar)",
      "O caso vai para o seguro ou para processo",
    ],
    includesTitle: "O que o laudo traz",
    includes: [
      "Inspeção no local, com medições e registro fotográfico",
      "Causa provável de cada problema",
      "Grau de risco e o que precisa ser feito primeiro",
      "Solução recomendada para o conserto",
      "Laudo assinado por engenheiro civil, com ART, aceito em acordos, seguros e processos",
    ],
    faq: [
      {
        q: "Toda rachadura é perigosa?",
        a: "Não. Muitas são só no revestimento. As que aumentam com o tempo, atravessam a parede ou aparecem junto de portas que emperram precisam de avaliação. O laudo diz qual é o seu caso.",
      },
      {
        q: "O que é o laudo cautelar de vizinhança?",
        a: "É o registro do estado dos imóveis vizinhos antes de uma obra começar. Se aparecer um dano depois, fica claro o que já existia e o que a obra causou. Serve para o vizinho e para a construtora.",
      },
      {
        q: "Quanto custa?",
        a: "Depende do problema e do tamanho do imóvel. Mande fotos, vídeos e um relato no WhatsApp. A primeira análise é gratuita e sem compromisso.",
      },
    ],
    cta: {
      label: "Descrever meu problema",
      message: "Olá! Vim pelo site e preciso de um laudo de engenharia diagnóstica. Vou mandar fotos, vídeos e contar o que está acontecendo.",
    },
    related: [{ label: "Laudo de infiltração e umidade", href: "/laudo-de-infiltracao" }],
  },
  {
    slug: "avaliacao-de-imovel",
    title: "Avaliação de imóvel em Porto Alegre",
    metaTitle: "Avaliação de imóvel com laudo técnico em Porto Alegre | Degil Engenharia",
    metaDescription:
      "Laudo de avaliação de imóvel conforme a NBR 14653, com ART, para inventário, partilha, venda ou garantia. Porto Alegre e região metropolitana.",
    tag: "Regularização e avaliação",
    lead:
      "O valor de mercado do imóvel em um laudo técnico assinado por engenheiro civil, para decidir com segurança e comprovar o valor quando alguém questionar.",
    whenTitle: "Quando você precisa",
    when: [
      "Inventário ou partilha de bens",
      "Separação ou divórcio com imóvel envolvido",
      "Vai vender ou comprar e quer saber o valor justo",
      "O banco ou um processo pediu um laudo de avaliação",
      "Quer contestar o valor usado em um imposto ou em uma cobrança",
    ],
    includesTitle: "O que a Degil faz",
    includes: [
      "Vistoria do imóvel",
      "Pesquisa de imóveis comparáveis na região",
      "Cálculo do valor de mercado conforme a NBR 14653",
      "Laudo de avaliação assinado por engenheiro civil, com ART",
    ],
    faq: [
      {
        q: "Qual a diferença entre o laudo e a avaliação do corretor?",
        a: "A opinião de valor do corretor serve para anunciar o imóvel. O laudo de avaliação segue a NBR 14653, tem ART do engenheiro e é o documento técnico usado em inventários, processos e bancos.",
      },
      {
        q: "Quanto tempo leva?",
        a: "Depende do tipo de imóvel e da documentação. Combinamos o prazo depois da primeira análise.",
      },
      {
        q: "Quanto custa?",
        a: "Depende do tipo, do tamanho e da finalidade da avaliação. Mande o endereço, a matrícula se tiver e fotos do imóvel no WhatsApp. A primeira análise é gratuita e sem compromisso.",
      },
    ],
    cta: {
      label: "Pedir avaliação",
      message: "Olá! Vim pelo site e preciso de uma avaliação de imóvel. Vou mandar o endereço e fotos.",
    },
  },
]

export function getServicePage(slug: string) {
  return servicePages.find((s) => s.slug === slug)
}
