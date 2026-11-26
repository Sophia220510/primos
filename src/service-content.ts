export const servicePages: Record<string, { name: string; title: string; description: string; photo: string; bath?: string; intro: string; sections: { title: string; text: string }[]; questions: [string, string][] }> = {
  "cromacao-em-sao-paulo": {
    name: "Cromação em São Paulo",
    title: "Serviço de Cromação em São Paulo | Cromeação Primos",
    description: "Serviço de cromação para peças de ferro, metais e zamac em São Paulo. Hastes de panela, parafusos e outras peças, em unidades ou lotes. Solicite avaliação.",
    photo: "parafusos-2", bath: "cromacao",
    intro: "Precisa de acabamento cromado para suas peças? A Cromeação Primos atende em São Paulo com avaliação do material, da superfície e da aplicação. Trabalhamos com unidades e lotes de peças de ferro, metais e zamac. Envie fotos para conversar sobre o seu pedido.",
    sections: [
      { title: "Cromação, cromeação ou cromagem?", text: "Esses termos aparecem nas buscas de quem procura acabamento com cromo. O ponto de partida do orçamento é explicar qual peça será tratada, seu material e o resultado desejado. Uma fotografia de referência ajuda a alinhar a aparência esperada com as condições reais da superfície." },
      { title: "Quais peças a Primos atende?", text: "Somos especialistas em hastes de panela. Nosso catálogo também apresenta trabalhos em parafusos, pesos de panela de pressão, dobradiças, torneiras, canoplas, flexíveis, guidões e molas. As fotografias mostram peças atendidas pela empresa; cada novo pedido precisa de avaliação própria, especialmente quando há roscas, encaixes ou medidas que devem ser preservadas." },
      { title: "O estado da superfície importa", text: "Informe se a peça é nova, já recebeu algum banho ou apresenta oxidação, riscos, tinta ou descascamento. O revestimento não substitui reparos estruturais nem garante, por si só, a correção de defeitos da base. A equipe avalia as condições antes de definir a viabilidade do serviço e o preparo necessário." },
      { title: "Ferro, metais e zamac", text: "O nome da peça nem sempre revela a liga usada na fabricação. Se você conhece o material, envie essa informação junto às fotos. Para peças de zamac, identifique também o estado do acabamento existente. Se não souber a composição, avise a equipe: a indicação do tratamento depende dessa avaliação." },
      { title: "Uma peça ou um lote de produção", text: "A Primos recebe consultas para unidades e lotes. Em pedidos com peças diferentes, separe os modelos e informe a quantidade de cada um. Dimensões, condição inicial, geometria e acabamento desejado ajudam a definir o orçamento. Confirme prazo e condições de entrega com a equipe antes de encaminhar o material." },
    ],
    questions: [
      ["Quanto custa cromar uma peça?", "Não há um preço único para todas as peças. O orçamento considera material, tamanho, quantidade, estado da superfície e acabamento pretendido. Envie fotos gerais e de detalhes para iniciar a avaliação."],
      ["É possível avaliar uma peça já cromada?", "Sim, você pode enviar fotos para avaliação. Mostre as regiões com desgaste, oxidação ou descascamento e informe o uso da peça. A possibilidade de um novo tratamento e o preparo necessário dependem da análise da equipe."],
      ["O serviço inclui qualquer tipo de cromação?", "Apresente sua necessidade antes de fechar o pedido. Para especificações de engenharia, cromo duro, tolerâncias ou exigências de desempenho, consulte expressamente a equipe; essas condições não devem ser presumidas a partir das fotos do catálogo."],
      ["Onde fica a Cromeação Primos?", "Na Rua Frei Inocêncio, 46, Jardim São Gabriel, São Paulo – SP, CEP 03940-050. O atendimento é de segunda a sexta, das 07h às 18h."],
    ],
  },
  "niquelacao-em-sao-paulo": {
    name: "Niquelação em São Paulo",
    title: "Serviço de Niquelação em São Paulo | Cromeação Primos",
    description: "Niquelação de peças em São Paulo: avaliação para ferro, metais e zamac, em unidades e lotes. Saiba o que informar e peça orçamento à Cromeação Primos.",
    photo: "dobradicas-1", bath: "niquelacao",
    intro: "A Primos oferece niquelação para peças de ferro, metais e zamac, conforme a avaliação do material e da aplicação. Para definir o banho, precisamos entender o uso da peça, sua condição atual e o acabamento esperado. Atendemos unidades e lotes em São Paulo.",
    sections: [
      { title: "O que é o banho de níquel?", text: "A niquelação é um revestimento de superfície com níquel. Dependendo do sistema de acabamento, o níquel pode ser utilizado como acabamento ou como camada anterior a outro revestimento, como o cromo. A definição para a sua peça exige avaliação; o nome do banho, sozinho, não especifica espessura, aparência ou desempenho." },
      { title: "Niquelação ou cromação: como escolher?", text: "Cromação e niquelação utilizam revestimentos distintos e podem participar de um mesmo sistema de acabamento. Informe se você precisa reproduzir uma amostra, seguir uma especificação ou apenas avaliar as opções. A equipe da Primos orienta a consulta conforme o material e o uso; você não precisa escolher o banho antes do primeiro contato." },
      { title: "Detalhes que ajudam a avaliar o pedido", text: "Fotografe as faces da peça e os pontos de encaixe. Em parafusos, mostre a rosca e a cabeça; em dobradiças, os furos e articulações; em componentes sanitários, as conexões e áreas de montagem. Informe medidas importantes e exigências de funcionamento para que esses detalhes façam parte da avaliação." },
      { title: "Peças em ferro, metais e zamac", text: "A Primos trabalha com esses materiais, mas a aplicação do banho é definida caso a caso. Se houver um revestimento anterior, envie imagens de áreas danificadas e descreva o histórico disponível. Em lotes mistos, separe materiais e modelos para facilitar a avaliação." },
      { title: "Como organizar lotes para orçamento", text: "Informe o número de peças por modelo, as dimensões aproximadas e a frequência prevista do pedido. Uma amostra ou desenho, quando disponível, ajuda a esclarecer o acabamento pretendido. Valores, prazo e condições de recebimento são combinados com a equipe após a avaliação." },
    ],
    questions: [
      ["A Primos faz niquelação de uma única peça?", "Atendemos consultas para unidades e lotes. Envie fotos, material e medidas da peça para avaliar a viabilidade e as condições do serviço."],
      ["Posso pedir niquelação sem saber o material?", "Pode iniciar o contato e explicar que não conhece o material. As fotos ajudam na conversa, mas podem não ser suficientes para identificá-lo; a equipe orientará o próximo passo."],
      ["Vocês seguem uma espessura ou norma específica?", "Envie a especificação antes de solicitar o serviço. A capacidade de atender espessura, norma, ensaio ou tolerância precisa ser confirmada pela equipe para aquele pedido."],
      ["Como pedir orçamento de banho de níquel?", "Envie pelo WhatsApp fotos gerais e de detalhes, quantidade, dimensões, material conhecido e uso previsto. Se existir uma amostra de acabamento ou desenho, inclua na consulta."],
    ],
  },
  "orcamento-de-cromacao": {
    name: "Como pedir orçamento de cromação",
    title: "Quanto Custa Cromar Peças? Como Pedir Orçamento | Primos",
    description: "Veja o que influencia o orçamento de cromação e niquelação: material, estado, medidas, quantidade e acabamento. Prepare sua consulta à Primos em São Paulo.",
    photo: "hastes-2",
    intro: "O orçamento começa com uma boa descrição da peça. Este guia ajuda você a reunir as informações para consultar cromação ou niquelação na Primos, seja para uma unidade ou um lote. A avaliação evita comparar pedidos que exigem preparos e acabamentos diferentes.",
    sections: [
      { title: "1. Mostre a peça inteira e os detalhes", text: "Faça uma foto geral em boa luz e outras de perto. Mostre riscos, oxidação, descascamento, furos, roscas e encaixes. Uma régua ao lado pode ajudar a entender a escala. Se houver vários modelos, fotografe cada um separadamente e identifique as quantidades." },
      { title: "2. Informe material e condição atual", text: "Diga se a peça é de ferro, outro metal ou zamac, quando souber. Informe se é nova, usada, pintada ou já banhada. Não é necessário adivinhar o material: explique o que você sabe e deixe os pontos incertos para a avaliação da equipe." },
      { title: "3. Explique o resultado que procura", text: "Você precisa de cromação, niquelação ou orientação para escolher? Existe uma amostra de acabamento que deseja aproximar? A peça terá contato com outras peças ou depende de encaixes precisos? Esses detalhes ajudam a alinhar a proposta ao uso pretendido." },
      { title: "4. Separe quantidade e medidas", text: "Um lote com diferentes modelos deve ter a quantidade indicada por item. Envie comprimento, largura ou diâmetro aproximados, conforme o formato. Informe também se o pedido é pontual ou recorrente e qual prazo você precisa, para verificar disponibilidade." },
      { title: "O que influencia o valor?", text: "O custo depende da combinação de material, geometria, dimensão, condição inicial, preparação necessária, quantidade e acabamento. Por isso, uma tabela genérica por peça pode não representar o seu pedido. A Primos fornece as condições após avaliar as informações e, quando necessário, a própria peça." },
      { title: "Antes de levar as peças", text: "Entre em contato para combinar o recebimento e confirmar o endereço: Rua Frei Inocêncio, 46, Jardim São Gabriel, São Paulo – SP. Atendemos de segunda a sexta, das 07h às 18h. Consulte prazos e condições de retirada diretamente com a equipe." },
    ],
    questions: [
      ["Uma foto é suficiente para fechar o orçamento?", "Uma foto pode iniciar a conversa, mas detalhes de material, estado e medidas podem exigir informações complementares ou avaliação presencial. A equipe confirmará o que é necessário."],
      ["O preço é o mesmo para unidades e lotes?", "As condições são avaliadas por pedido. Informe a quantidade de cada modelo para receber uma proposta correspondente ao seu material."],
      ["Preciso retirar tinta ou o banho antigo antes?", "Converse com a equipe antes de fazer qualquer preparo. Informe a condição atual e envie fotos para receber orientação sobre o recebimento das peças."],
    ],
  },
};

export const productAdvice: Record<string, [string, string]> = {
  hastes: ["Hastes de panela: comprimento, furos e acabamento", "Informe o comprimento, a largura e a quantidade por modelo. Mostre os furos, as extremidades e as superfícies visíveis da haste. Se houver referência de acabamento ou desenho, envie junto ao pedido. A Primos é especialista no acabamento de hastes de panela e atende consultas para unidades e lotes."],
  parafusos: ["Parafusos: atenção à rosca e ao encaixe", "Envie fotos da cabeça, da rosca e do corpo, além das medidas e da quantidade. Identifique o material quando conhecido e informe qualquer tolerância ou exigência de montagem. O banho deve ser avaliado considerando a aplicação; características mecânicas e requisitos de peças de segurança precisam ser apresentados antes do serviço."],
  pesos: ["Pesos de panela de pressão: identifique o modelo", "Mostre as faces, os furos e as regiões de montagem. Informe material, quantidade e dimensões. A consulta é para acabamento de superfície: o tratamento não certifica o funcionamento do conjunto nem substitui a avaliação do fabricante sobre a segurança e a aplicação da peça."],
  dobradicas: ["Dobradiças: articulações, furos e partes visíveis", "Fotografe a dobradiça aberta e fechada, indicando as medidas e a quantidade por modelo. Informe se o conjunto está montado e se já existe revestimento. Furos, pinos e áreas de movimento devem ser considerados na avaliação do acabamento."],
  torneiras: ["Torneiras: acabamento e conexões", "Envie imagens do corpo e das conexões, indicando se há componentes internos ou peças de outros materiais no conjunto. Mostre desgaste ou descascamento existente. Confirme com a equipe as condições de recebimento e o escopo do acabamento antes de encaminhar o material."],
  canoplas: ["Canoplas: dimensões e superfície aparente", "Informe diâmetros, altura, material conhecido e quantidade. Fotografe a parte externa e a interna e indique qual face ficará aparente na montagem. Se precisar aproximar o acabamento de outro componente, envie uma imagem de referência para a avaliação."],
  flexiveis: ["Flexíveis: comprimento e componentes do conjunto", "Apresente o comprimento e as extremidades, além do material e da quantidade. Informe se existem vedações ou componentes internos. O acabamento e as condições de recebimento precisam ser avaliados conforme a construção e o uso do conjunto."],
  guidoes: ["Guidões: formato, medidas e estado atual", "Envie fotos do guidão inteiro, das curvas, das pontas e das áreas de fixação. Informe as dimensões e a presença de tinta, corrosão ou banho anterior. O serviço de acabamento não corrige deformações ou danos estruturais; descreva o estado da peça na consulta."],
  "outras-pecas": ["Molas: geometria e aplicação", "Informe comprimento, diâmetro e quantidade por modelo. Mostre as extremidades e explique o uso previsto, especialmente quando houver exigências mecânicas. O material e a aplicação orientam a avaliação da viabilidade do banho."],
};
