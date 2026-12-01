'use strict';

(function () {
  window.ChecaAi = window.ChecaAi || {};

  /**
   * @typedef {Object} MissionFormat
   * @property {'group-chat'|'private-chat'|'social-post'|'link-post'|'document'} type
   * @property {string} header  nome do grupo, perfil ou órgão
   * @property {string} badge   selo curto da publicação ('' se não houver)
   *
   * @typedef {Object} MissionPhoto  foto real (arquivo local, com crédito visível)
   * @property {'photo'} kind
   * @property {string} src  caminho do arquivo
   * @property {string} alt  descrição da foto
   * @property {string} credit  "Foto: Autor, Licença, via Wikimedia Commons"
   * @property {number} width  largura real em px (reserva o espaço no layout)
   * @property {number} height  altura real em px
   *
   * @typedef {Object} MissionDocument  documento desenhado em HTML/CSS (ofício, comunicado)
   * @property {'document'} kind
   * @property {{type: 'crest'|'logo', src?: string, alt?: string}} brand  brasão inventado ou logo (arquivo)
   * @property {string} orgLine  linha da instituição (completa; usada quando não há logo)
   * @property {string} [orgLineWithLogo]  linha mais curta, usada enquanto o logo está na tela (o logo já traz o nome)
   * @property {string} [subtitle]
   * @property {string} number  título completo, ex.: "OFÍCIO Nº 487/2026"
   * @property {string} body
   * @property {string} place
   * @property {string} date
   * @property {{name?: string, role: string}} signature  sem name: linha de assinatura e só o cargo
   * @property {string} alt  descrição para leitor de tela
   *
   * @typedef {Object} MissionTool
   * @property {string} label  nome da ferramenta
   * @property {string} clue   pista revelada ao tocar
   *
   * @typedef {Object} MissionSignal
   * @property {string} text
   * @property {boolean} isSuspicious  true = sinal verdadeiro; false = isca
   *
   * @typedef {Object} Mission
   * @property {string} id  'F1'... 'D3' (letra do nível + número)
   * @property {'easy'|'medium'|'hard'} level
   * @property {string} title
   * @property {MissionFormat} format
   * @property {string} content  texto da publicação
   * @property {MissionPhoto|MissionDocument|null} image  mídia da publicação (null = sem mídia)
   * @property {MissionTool[]} tools
   * @property {MissionSignal[]} signals
   * @property {'true'|'false'|'misleading'|'unproven'} verdict
   * @property {string} explanation  gabarito comentado
   * @property {string} howToProtect
   * @property {string} reference  fascículo do CERT.br
   */

  /** Rótulos dos vereditos, em português. */
  const VERDICT_LABELS = Object.freeze({
    true: 'Verdadeira',
    false: 'Falsa',
    misleading: 'Enganosa / fora de contexto',
    unproven: 'Sem provas suficientes'
  });

  /** Rótulos dos níveis, em português. */
  const LEVEL_LABELS = Object.freeze({
    easy: 'Fácil',
    medium: 'Médio',
    hard: 'Difícil'
  });

  /** Ordem dos níveis em uma partida. */
  const LEVEL_ORDER = Object.freeze(['easy', 'medium', 'hard']);

  /** Congela o objeto e tudo que há dentro dele. */
  function deepFreeze(value) {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.freeze(value);
      Object.keys(value).forEach((key) => deepFreeze(value[key]));
    }
    return value;
  }

  /** @type {Mission[]} */
  const MISSIONS = deepFreeze([
    {
      id: 'F1',
      level: 'easy',
      title: 'Aulas suspensas na semana que vem',
      format: { type: 'group-chat', header: 'Turma 1º Ano 🏫', badge: 'Encaminhada com frequência' },
      content: 'URGENTE!!! A Escola Estadual Monte Verde vai SUSPENDER as aulas a semana que vem inteira. Avisa todo mundo, compartilha antes que apaguem!!!',
      image: null,
      tools: [
        { label: 'Ver o histórico da mensagem', clue: 'A mensagem está marcada como "Encaminhada com frequência". O histórico mostra só quem a enviou ao grupo; o autor original não aparece.' },
        { label: 'Site oficial da escola', clue: 'A lista de avisos termina num comunicado de 15 dias atrás, sobre a feira de ciências.' },
        { label: 'Ver a data da mensagem', clue: 'O texto diz "a semana que vem". A mensagem não mostra o dia em que foi escrita.' }
      ],
      signals: [
        { text: 'Foi enviada no grupo da turma', isSuspicious: false },
        { text: 'Pede para compartilhar antes que "apaguem"', isSuspicious: true },
        { text: 'Tem várias palavras em letras maiúsculas', isSuspicious: false },
        { text: 'Não mostra quem fez o anúncio', isSuspicious: true },
        { text: 'Cita o nome de uma escola', isSuspicious: false },
        { text: 'Fala em "semana que vem" sem dizer a data', isSuspicious: true }
      ],
      verdict: 'unproven',
      explanation: 'Ninguém confirmou nem desmentiu o anúncio. Não dá para dizer que é falso, mas também não há prova de que seja verdade. Letras maiúsculas ou vir de um grupo conhecido não provam nada. Sem fonte e sem data, o certo é não repassar e esperar o canal oficial.',
      howToProtect: 'Na dúvida, não compartilhe. Procure o site ou o perfil oficial da escola, ou pergunte direto à secretaria.',
      reference: 'Boatos — "Tem cara de boato?", "Vá direto à fonte da notícia", "Ajude a combater os boatos".'
    },
    {
      id: 'F2',
      level: 'easy',
      title: 'A corrente do aplicativo pago',
      format: { type: 'private-chat', header: 'Conversa particular', badge: 'Encaminhada' },
      content: '⚠️ ATENÇÃO: a partir de segunda-feira o app de mensagens vai cobrar R$ 0,37 por mensagem enviada! Para continuar GRÁTIS, repasse este aviso para 10 contatos. Quem não repassar terá a conta apagada. Informação confirmada pelo dono do aplicativo!',
      image: null,
      tools: [
        { label: 'Site oficial do aplicativo', clue: 'A página de novidades não cita cobrança por mensagem. A página de ajuda diz: "O aplicativo é gratuito."' },
        { label: 'Agência de checagem', clue: '"Checagem: não é verdade. Essa corrente circula desde 2015, com pequenas mudanças no valor."' },
        { label: 'Reler a mensagem', clue: 'A mensagem diz: "Informação confirmada pelo dono do aplicativo!". É a única menção a quem confirmou.' }
      ],
      signals: [
        { text: 'Exige repassar para 10 contatos', isSuspicious: true },
        { text: 'Cita um valor em reais', isSuspicious: false },
        { text: 'Ameaça apagar a conta de quem não repassar', isSuspicious: true },
        { text: 'Diz que o dono confirmou, sem mostrar onde', isSuspicious: true },
        { text: 'Começa com um emoji de alerta', isSuspicious: false },
        { text: 'O site oficial do aplicativo não fala em cobrança', isSuspicious: true }
      ],
      verdict: 'false',
      explanation: 'É uma corrente antiga. O site oficial não anuncia cobrança, e agências de checagem já classificaram a mensagem como falsa. Repasse obrigatório com ameaça é padrão de corrente; valor em reais e emoji de alerta não provam nada.',
      howToProtect: 'Não repasse correntes. Confira no canal oficial do serviço e em uma agência de checagem antes de acreditar.',
      reference: 'Boatos — "O que são boatos?" (correntes), "Consulte agências de checagem".'
    },
    {
      id: 'F3',
      level: 'easy',
      title: 'A mostra cancelada',
      format: { type: 'document', header: 'Turma 1º Ano', badge: 'Encaminhada' },
      content: 'COMUNICADO Nº 058/2026 — Informamos que a Mostra de Cibersegurança CiberMissões 2026 está CANCELADA por motivo de manutenção na rede do campus. As atividades serão remarcadas em data a definir. Arinos, 27 de novembro de 2026. Marta Regina Fontoura, Coordenadora de Ensino.',
      image: {
        kind: 'document',
        brand: { type: 'logo', src: 'assets/images/marcas/ifnmg-arinos.png', alt: 'Logo do IFNMG Campus Arinos' },
        orgLine: 'Instituto Federal do Norte de Minas Gerais — Campus Arinos · Coordenação de Ensino',
        orgLineWithLogo: 'Campus Arinos · Coordenação de Ensino',
        number: 'COMUNICADO Nº 058/2026',
        body: 'Informamos que a Mostra de Cibersegurança CiberMissões 2026 está CANCELADA por motivo de manutenção na rede do campus. As atividades serão remarcadas em data a definir.',
        place: 'Arinos',
        date: '27 de novembro de 2026',
        signature: { name: 'Marta Regina Fontoura', role: 'Coordenadora de Ensino' },
        alt: 'Comunicado nº 058/2026 do IFNMG Campus Arinos, com o logo da instituição, avisando o cancelamento da mostra CiberMissões 2026, assinado por Marta Regina Fontoura, Coordenadora de Ensino.'
      },
      tools: [
        { label: 'Site oficial do campus', clue: 'Notícia publicada ontem: "CiberMissões 2026 acontece nesta quinta". A lista de comunicados vai até o nº 057.' },
        { label: 'Ver onde você está', clue: 'Você está na mostra agora: as estações estão abertas e recebendo visitantes.' },
        { label: 'Analisar a imagem', clue: 'O logo é igual ao do site do campus. O nome de quem assina não consta no quadro de servidores do campus.' }
      ],
      signals: [
        { text: 'Tem o logo do campus', isSuspicious: false },
        { text: 'O comunicado nº 058 não está na lista do site do campus', isSuspicious: true },
        { text: 'Tem número de comunicado', isSuspicious: false },
        { text: 'Quem assina não consta no quadro de servidores', isSuspicious: true },
        { text: 'Escreve "CANCELADA" em letras maiúsculas', isSuspicious: false },
        { text: 'Diz que a mostra foi cancelada, e ela está acontecendo agora', isSuspicious: true },
        { text: 'Dá como motivo a manutenção na rede do campus', isSuspicious: false }
      ],
      verdict: 'false',
      explanation: 'Logo e número de comunicado parecem oficiais, mas não provam nada: qualquer um copia um logotipo. O comunicado não está na lista do site, quem assina não consta entre os servidores e a mostra está acontecendo. É um comunicado falso.',
      howToProtect: 'Comunicado da escola se confere no site e nos canais oficiais do campus. Logotipo não é prova.',
      reference: 'Boatos — "Vá direto à fonte da notícia", "Observe os detalhes de imagens e vídeos".'
    },
    {
      id: 'M1',
      level: 'medium',
      title: 'A enchente de hoje (que não era de hoje)',
      format: { type: 'social-post', header: '@noticias.da.aurora.ja', badge: '' },
      content: 'AGORA! Centro de Nova Aurora debaixo d\'água 😱 Evitem a Avenida Central! Compartilhem pra todo mundo saber!',
      image: {
        kind: 'photo',
        src: 'assets/images/missoes/m1-enchente.jpg',
        alt: 'Foto real de uma rua arborizada alagada, com carros cobertos pela água.',
        credit: 'Foto: Don Becker (USGS), domínio público, via Wikimedia Commons',
        width: 1200,
        height: 798
      },
      tools: [
        { label: 'Buscar a imagem', clue: 'A mesma foto aparece em reportagens de 2008 sobre uma enchente em Cedar Rapids, nos Estados Unidos.' },
        { label: 'Conferir a data', clue: 'O post foi publicado hoje, às 10h12. As reportagens com a mesma foto são de 2008.' },
        { label: 'Defesa Civil de Nova Aurora (perfil oficial)', clue: '"Sem chuva forte nas últimas 24 horas. Nenhum ponto de alagamento registrado."' }
      ],
      signals: [
        { text: 'A foto aparece em reportagens de 2008, de outro país', isSuspicious: true },
        { text: 'Mostra uma rua alagada com carros', isSuspicious: false },
        { text: 'Usa um emoji de susto', isSuspicious: false },
        { text: 'A Defesa Civil local não registra alagamento hoje', isSuspicious: true },
        { text: 'Cita a Avenida Central pelo nome', isSuspicious: false }
      ],
      verdict: 'misleading',
      explanation: 'A foto é verdadeira, a enchente aconteceu, mas em 2008 e nos Estados Unidos. Usar um conteúdo real com data ou local trocados também engana. Por isso não é "montagem": a imagem não foi editada, só tirada do contexto.',
      howToProtect: 'Busque a imagem para achar a primeira publicação. Confira a data do fato e se o local bate. Para emergências, siga a Defesa Civil.',
      reference: 'Boatos — "Confira a data da notícia e dos fatos", "Observe os detalhes de imagens e vídeos" (busque a versão original).'
    },
    {
      id: 'M2',
      level: 'medium',
      title: 'A pesquisa do celular na sala',
      format: { type: 'link-post', header: 'Saber Já!', badge: 'Link' },
      content: 'CIÊNCIA COMPROVA: celular na sala de aula derruba as notas dos alunos pela METADE! 📉 Leia a pesquisa completa →',
      image: null,
      tools: [
        { label: 'Ler o original', clue: 'A pesquisa foi feita por uma universidade, com 120 alunos. Resultado: quem usava o celular para assuntos fora da aula tirou, em média, 6% menos nas provas.' },
        { label: 'Conferir a data', clue: 'A pesquisa é de 2016. O post foi publicado esta semana.' },
        { label: 'Comparar com outras fontes', clue: 'Dois jornais conhecidos noticiaram a mesma pesquisa: "Uso do celular fora da aula tem relação com notas um pouco menores".' }
      ],
      signals: [
        { text: 'Tem um link para a pesquisa completa', isSuspicious: false },
        { text: 'Diz "pela METADE", e a pesquisa mediu 6% a menos', isSuspicious: true },
        { text: 'Começa com palavras em letras maiúsculas', isSuspicious: false },
        { text: 'Publica esta semana uma pesquisa de 2016', isSuspicious: true },
        { text: 'Usa um emoji de gráfico', isSuspicious: false },
        { text: 'Fala em "celular na sala", e a pesquisa trata de uso fora da aula', isSuspicious: true }
      ],
      verdict: 'misleading',
      explanation: 'A pesquisa é real, mas a manchete distorce o resultado: a diferença foi de 6%, não de 50%, o estudo é de 2016 e trata de uso fora da aula. Link, maiúsculas e emoji não provam nada: o que vale é comparar com o original.',
      howToProtect: 'Não se guie só pelo título. Abra a fonte original, compare números e datas e veja como veículos confiáveis noticiaram o assunto.',
      reference: 'Boatos — "Não se deixe levar pelo título da notícia", "Cheque os fatos em mais de uma fonte".'
    },
    {
      id: 'M3',
      level: 'medium',
      title: 'A multa do lixo',
      format: { type: 'group-chat', header: 'Vizinhos da Rua das Flores', badge: 'Encaminhada' },
      content: 'A partir de 1º de dezembro, quem colocar lixo na calçada fora do horário da coleta vai levar multa de R$ 150 em Nova Aurora. Saiu a lei! Avisem os vizinhos.',
      image: null,
      tools: [
        { label: 'Procurar a lei', clue: 'No site da Câmara Municipal de Nova Aurora está a Lei nº 2.341/2026, publicada em 3 de novembro.' },
        { label: 'Conferir a data', clue: 'A Lei nº 2.341/2026 vale a partir de 1º de dezembro de 2026, a mesma data citada na mensagem.' },
        { label: 'Comparar com outras fontes', clue: 'O jornal Diário da Aurora e o perfil oficial da Prefeitura explicam a mesma regra e o mesmo valor: R$ 150.' }
      ],
      signals: [
        { text: 'Cita uma multa de R$ 150', isSuspicious: false },
        { text: 'Foi enviada sem o link da lei', isSuspicious: true },
        { text: 'Diz que "saiu a lei"', isSuspicious: false },
        { text: 'Não mostra quem escreveu a mensagem', isSuspicious: true }
      ],
      verdict: 'true',
      explanation: 'A mensagem veio sem link e sem autor, mas a lei existe: está no site da Câmara, foi publicada em 3 de novembro, e o jornal e a Prefeitura confirmam a regra e o valor. Multa e valor na mensagem não provam nada: o que valeu foi a checagem.',
      howToProtect: 'Quando for repassar algo verdadeiro, mande junto o link da fonte oficial.',
      reference: 'Boatos — "Vá direto à fonte da notícia", "Cheque os fatos em mais de uma fonte".'
    },
    {
      id: 'D1',
      level: 'hard',
      title: 'O comunicado oficial que não existia',
      format: { type: 'document', header: 'Prefeitura Municipal de Nova Aurora — Secretaria de Educação', badge: '' },
      content: 'OFÍCIO Nº 487/2026 — Comunicamos que, devido à reforma das escolas municipais, as provas finais estão ADIADAS para fevereiro de 2027. Nova Aurora, 31 de novembro de 2026. Secretária Municipal de Educação.',
      image: {
        kind: 'document',
        brand: { type: 'crest' },
        orgLine: 'Prefeitura Municipal de Nova Aurora — Secretaria de Educação',
        number: 'OFÍCIO Nº 487/2026',
        body: 'Comunicamos que, devido à reforma das escolas municipais, as provas finais estão ADIADAS para fevereiro de 2027.',
        place: 'Nova Aurora',
        date: '31 de novembro de 2026',
        signature: { role: 'Secretária Municipal de Educação' },
        alt: 'Ofício da Prefeitura de Nova Aurora com brasão, número 487/2026, aviso de adiamento das provas finais, data 31 de novembro de 2026 e assinatura sem nome.'
      },
      tools: [
        { label: 'Site oficial da Prefeitura', clue: 'A lista de ofícios de 2026 vai até o nº 312. Não há ofício nº 487.' },
        { label: 'Perfil oficial da Secretaria de Educação', clue: 'Post de ontem: "ATENÇÃO: circula um comunicado que não foi emitido pela Secretaria sobre adiamento das provas. O calendário está mantido."' },
        { label: 'Analisar a imagem', clue: 'O brasão tem cores diferentes das do brasão do site oficial. A data escrita é 31 de novembro. Na assinatura, aparece o cargo, sem o nome.' }
      ],
      signals: [
        { text: 'Traz a data 31 de novembro, e novembro tem 30 dias', isSuspicious: true },
        { text: 'Cita a reforma das escolas municipais', isSuspicious: false },
        { text: 'O ofício nº 487 não está na lista do site da Prefeitura', isSuspicious: true },
        { text: 'O brasão tem cores diferentes do brasão oficial', isSuspicious: true },
        { text: 'Escreve "ADIADAS" em letras maiúsculas', isSuspicious: false },
        { text: 'A assinatura traz o cargo, sem o nome', isSuspicious: true },
        { text: 'Traz o nome da Secretaria de Educação no topo', isSuspicious: false }
      ],
      verdict: 'false',
      explanation: 'A aparência oficial sozinha não prova nada. Aqui o documento traz data que não existe, número fora da lista do site e brasão diferente, e a própria Secretaria avisou que não o emitiu. É uma falsificação.',
      howToProtect: 'Documento "oficial" se confere no canal oficial: site e perfis verificados da instituição. Se ela desmentiu, ajude a avisar quem compartilhou.',
      reference: 'Boatos — "Vá direto à fonte da notícia", "Observe os detalhes de imagens e vídeos", "Oriente outras pessoas a não compartilharem boatos".'
    },
    {
      id: 'D2',
      level: 'hard',
      title: 'A ponte interditada',
      format: { type: 'group-chat', header: 'Família 👨‍👩‍👧', badge: 'Encaminhada' },
      content: 'Gente, a ponte do Rio Aurora na estrada pra Vila Serena tá INTERDITADA até sexta! Rachou a pilastra. Quem for viajar vai ter que dar a volta por Santa Luz. Passem pra frente!',
      image: null,
      tools: [
        { label: 'Reler a mensagem', clue: 'A mensagem cita a ponte do Rio Aurora, a estrada para a Vila Serena, o prazo "até sexta" e o desvio por Santa Luz.' },
        { label: 'Órgão oficial de estradas (site do DER Estadual, fictício)', clue: 'Aviso publicado ontem: "Ponte sobre o Rio Aurora (km 42) interditada para vistoria estrutural até sexta-feira. Desvio por Santa Luz."' },
        { label: 'Comparar com outras fontes', clue: 'A rádio local e o perfil oficial da Prefeitura repetem a informação, com a mesma data.' }
      ],
      signals: [
        { text: 'Fala de uma pilastra rachada', isSuspicious: false },
        { text: 'Foi encaminhada, sem link para a fonte', isSuspicious: true },
        { text: 'Cita um prazo ("até sexta")', isSuspicious: false },
        { text: 'Indica um desvio por Santa Luz', isSuspicious: false },
        { text: 'Pede para "passar pra frente"', isSuspicious: true },
        { text: 'Chegou num grupo de família', isSuspicious: false }
      ],
      verdict: 'true',
      explanation: 'A mensagem tinha pontos de atenção (encaminhada, sem link, pedindo repasse), mas a checagem confirmou: o órgão oficial de estradas, a Prefeitura e a rádio publicaram a mesma informação. Desconfiar é o primeiro passo; o veredito vem depois de checar.',
      howToProtect: 'Se for repassar algo verdadeiro, mande junto o link da fonte oficial. Assim quem recebe também consegue checar.',
      reference: 'Boatos — "Cheque os fatos em mais de uma fonte", "Informe-se com outras pessoas e meios de comunicação".'
    },
    {
      id: 'D3',
      level: 'hard',
      title: 'A escola que vai fechar',
      format: { type: 'private-chat', header: 'Conversa particular', badge: '' },
      content: 'Menina, minha prima que trabalha na prefeitura disse que a Escola Municipal Vale do Sol vai FECHAR no ano que vem! Os alunos vão ser mandados pra outras escolas. Já tá decidido!!',
      image: null,
      tools: [
        { label: 'Ver de onde veio', clue: 'A mensagem atribui a informação a "minha prima que trabalha na prefeitura".' },
        { label: 'Site oficial da Prefeitura', clue: 'Há um "Estudo de reorganização da rede municipal de ensino" em andamento. O texto do estudo não cita escolas pelo nome e não traz decisões.' },
        { label: 'Comparar com outras fontes', clue: 'O Diário da Aurora noticiou: "Prefeitura estuda mudanças na rede escolar; nada foi decidido. Audiência pública em março."' }
      ],
      signals: [
        { text: 'A informação vem de uma pessoa sem nome ("minha prima")', isSuspicious: true },
        { text: 'Cita o nome de uma escola', isSuspicious: false },
        { text: 'Diz "já tá decidido", e o estudo não traz decisão', isSuspicious: true },
        { text: 'Chegou numa conversa particular', isSuspicious: false },
        { text: 'O estudo da Prefeitura não cita a escola', isSuspicious: true }
      ],
      verdict: 'unproven',
      explanation: 'Existe um estudo, mas ele não cita a escola nem decidiu nada, e a audiência só acontece em março. Não dá para dizer que é verdade nem que é mentira: faltam provas. Também não é enganosa, porque não há um fato real distorcido, só uma suposição.',
      howToProtect: 'Antes de repassar, pergunte: quem disse isso e onde está escrito? Sem documento, espere o anúncio oficial.',
      reference: 'Boatos — "Tem cara de boato?" (autor omitido, falta de provas), "Vá direto à fonte da notícia".'
    }
  ]);

  /**
   * Missões de um nível.
   * @param {'easy'|'medium'|'hard'} level
   * @returns {Mission[]}
   */
  function getMissionsByLevel(level) {
    return MISSIONS.filter((m) => m.level === level);
  }

  /**
   * Sorteia a partida: ChecaAi.config.MISSIONS_PER_LEVEL_IN_MATCH missões por nível,
   * na ordem fácil, médio, difícil.
   * @param {() => number} [random] padrão Math.random
   * @returns {Mission[]}
   */
  function drawMatch(random) {
    const perLevel = window.ChecaAi.config.MISSIONS_PER_LEVEL_IN_MATCH;
    const utils = window.ChecaAi.utils;
    const match = [];
    LEVEL_ORDER.forEach((level) => {
      const pool = getMissionsByLevel(level);
      if (pool.length < perLevel) {
        throw new Error('Sorteio impossível: o nível "' + level + '" tem ' + pool.length +
          ' missão(ões), mas a partida pede ' + perLevel + '. Cadastre mais missões em js/missions-data.js.');
      }
      utils.shuffle(pool, random).slice(0, perLevel).forEach((m) => match.push(m));
    });
    return match;
  }

  /**
   * Missão pelo id ('F1', 'M2'...).
   * @param {string} id
   * @returns {Mission|undefined}
   */
  function getMissionById(id) {
    return MISSIONS.find((m) => m.id === id);
  }

  window.ChecaAi.missions = {
    all: MISSIONS,
    VERDICT_LABELS,
    LEVEL_LABELS,
    LEVEL_ORDER,
    getMissionsByLevel,
    getMissionById,
    drawMatch
  };
})();
