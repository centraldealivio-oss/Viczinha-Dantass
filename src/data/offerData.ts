import { Bonus, FaqItem, PainPoint, QuizQuestion, Testimonial } from '../types';
import protocoloImg from '../assets/images/protocolo_100_bpm.jpg';
import raioXImg from '../assets/images/raio_x_gatilho.jpg';
import blindagemImg from '../assets/images/blindagem_vinc.jpg';

export const OFFER_PRICE = {
  original: 'R$ 47,86',
  current: 'R$ 17,90',
  discountPercentage: '62%',
  expirationDate: '25/08',
  checkoutUrl: 'https://checkoutonline.org.ua/c/1c92869de9'
};

export const getCheckoutUrlWithUtms = (): string => {
  const baseUrl = OFFER_PRICE.checkoutUrl;
  if (typeof window === 'undefined') return baseUrl;
  
  try {
    const urlObj = new URL(baseUrl);
    const currentParams = new URLSearchParams(window.location.search);
    
    // Whitelist only valid marketing & tracking query parameters to prevent breaking payment gateway JS
    const ALLOWED_PARAMS = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_term',
      'utm_content',
      'src',
      'sck',
      'xcod'
    ];
    
    currentParams.forEach((value, key) => {
      const lowerKey = key.toLowerCase();
      if (ALLOWED_PARAMS.includes(lowerKey) && value) {
        urlObj.searchParams.set(key, value);
      }
    });
    
    return urlObj.toString();
  } catch {
    return baseUrl;
  }
};

export const PAIN_POINTS: PainPoint[] = [
  {
    id: 'ciume',
    title: 'Ciúme Reativo e Invasivo',
    quote: '"Eu sinto um nó no peito, imagino mil cenários e quando vejo já estou cobrando, olhando o celular ou acusando sem ter certeza..."',
    symptom: 'Aceleração cardíaca repentina, urgência em investigar, incapacidade de focar em outra coisa enquanto não tirar a limpo.',
    neuroExplanation: 'A amígdala cerebral interpreta o menor sinal de distância (uma resposta demorada, um tom diferente) como ameaça de abandono, inundando o corpo com cortisol e desligando o raciocínio lógico.',
    icon: 'ShieldAlert'
  },
  {
    id: 'explosao',
    title: 'Explosão e Palavras sem Volta',
    quote: '"Uma discussão boba sobre a louça ou um atraso vira uma guerra. Falo coisas horríveis que nem sinto de verdade e depois me afundo em arrependimento..."',
    symptom: 'Visão de túnel, gritos, nó na garganta, sensação de raiva incontrolável seguida por vergonha e vontade de chorar.',
    neuroExplanation: 'Quando seus batimentos ultrapassam 100 BPM, seu córtex pré-frontal (responsável pela empatia e ponderação) é desligado. O cérebro entra em modo de ataque primal.',
    icon: 'Flame'
  },
  {
    id: 'afastamento',
    title: 'Fuga, Silêncio e Muro de Gelo',
    quote: '"Quando o clima esquenta, eu travo. Me fecho no quarto, ignoro por dias, finjo que não me importo, mas por dentro estou me destruindo..."',
    symptom: 'Incapacidade de se expressar na hora, resposta curta, frieza defensiva, vontade de sumir.',
    neuroExplanation: 'Em vez da resposta de "Luta", seu sistema nervoso escolhe a resposta de "Congelamento" (Freeze). O silêncio parece proteção, mas destrói a confiança do parceiro.',
    icon: 'Snowflake'
  },
  {
    id: 'autossabotagem',
    title: 'Autossabotagem no Melhor Momento',
    quote: '"Quando tudo vai bem no relacionamento, eu crio um problema do nada. Tenho a sensação de que é bom demais pra ser verdade e que vou ser abandonado(a)..."',
    symptom: 'Procurar defeitos, provocar o parceiro para testar se ele vai embora, medo constante do término.',
    neuroExplanation: 'Seu cérebro aprendeu na infância ou em relações passadas que estabilidade é perigosa. Ele cria uma crise controlada antes que aconteça uma rejeição surpresa.',
    icon: 'HeartCrush'
  }
];

export const BONUSES: Bonus[] = [
  {
    id: 1,
    badge: 'BÔNUS 1',
    title: 'Protocolo 100 BPM',
    tagline: 'Descubra e desative o padrão automático que comanda suas reações hoje',
    description: 'Um guia prático para reconhecer se o que comanda suas reações hoje é ciúme reativo, apego ansioso, evitação da intimidade ou o ciclo de perseguir e se afastar.',
    whenItHelps: 'Quando você sente que repete o mesmo tipo de ciúme ou de briga com pessoas diferentes, mas ainda não consegue nomear com clareza o padrão por trás disso.',
    iconName: 'Target',
    image: 'https://i.ibb.co/FkPGB1Wg/Chat-GPT-Image-25-de-jul-de-2026-00-26-53-Copia.png'
  },
  {
    id: 2,
    badge: 'BÔNUS 2',
    title: 'Raio-X do Gatilho',
    tagline: 'Mapeie onde a reação automática começa ANTES da briga explodir',
    description: 'Aprenda a mapear frases, silêncios, atrasos e sinais visuais de distância que ativam sua resposta automática de ciúme, cobrança ou afastamento com precisão cirúrgica.',
    whenItHelps: 'Quando uma discussão pequena escala rápido demais e só depois você percebe que estava reagindo a um medo antigo do passado, e não à situação atual.',
    iconName: 'Zap',
    image: 'https://i.ibb.co/Y7HzdtvN/Chat-GPT-Image-25-de-jul-de-2026-00-26-57-Copia.png'
  },
  {
    id: 3,
    badge: 'BÔNUS 3',
    title: 'Blindagem do Vínculo',
    tagline: 'O passo a passo rápido para usar no calor do momento',
    description: 'Um protocolo de emergência para aplicar no exato momento em que você sente a temperatura da discussão subindo — antes de explodir, se retrair ou sabotar a conversa.',
    whenItHelps: 'Nos momentos em que a emoção sobe rápido durante uma conversa com seu parceiro(a) e você precisa de um freio de emergência prático para não reagir no automático.',
    iconName: 'LifeBuoy',
    image: 'https://i.ibb.co/zW8CpCc4/Chat-GPT-Image-25-de-jul-de-2026-00-29-18.png'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Marcos Martins',
    handle: '@_a.martins_98',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    category: 'brigas',
    highlight: 'Mudou completamente como eu discuto com minha esposa',
    text: 'Eu brigava toda semana pelo mesmo motivo, já tinha virado hábito, sempre por besteira. Comprei achando que era só mais um material qualquer, e percebi que eu reagia no automático — nem era sobre a briga em si. Mudou completamente como eu discuto com minha esposa.'
  },
  {
    id: '2',
    name: 'Alessandro Beeck',
    handle: '@Ales.sandrobeeck',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    category: 'afastamento',
    highlight: 'Ele mostra o porquê e comprova com estudo, não opinião',
    text: 'Confesso que comprei achando que era mais um conteúdo genérico. Não é. Ele mostra o porquê e comprova com estudo, não com opinião. Eu travava toda vez que a relação ficava séria, já perdi gente boa por causa disso e nunca entendia o motivo. Só contando meu caso mesmo, galera. Top demais.'
  },
  {
    id: '3',
    name: 'Angela Maria',
    handle: '@angelamaria.psi',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    category: 'ciume',
    highlight: 'O ciúme me consumia. Pela 1ª vez consigo parar antes de explodir',
    text: 'O ciúme que eu sentia me consumia por dentro. Hoje eu entendo de onde ele vem, e pela primeira vez consigo parar antes de explodir. Isso mudou meu relacionamento de um jeito que terapia nenhuma tinha conseguido.'
  },
  {
    id: '4',
    name: 'Rafael Cordeiro',
    handle: '@rafael_cordeiro',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    category: 'afastamento',
    highlight: 'Hoje eu aviso quando preciso de espaço em vez de sumir',
    text: 'Eu vivia me afastando toda vez que a gente brigava sério de verdade, e nunca entendi o motivo. Comprei o Antes da Explosão sem esperar muita coisa e vi que era um padrão meu, por causa de coisas da infância... não falta de amor. Hoje eu aviso quando preciso de espaço, em vez de simplesmente sumir. E ela me entende.'
  },
  {
    id: '5',
    name: 'Thiago Almeida',
    handle: '@thiago_almeida_oficial',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    category: 'brigas',
    highlight: 'Meu corpo entrava em alerta antes da minha cabeça processar',
    text: 'Qualquer discussão boba virava guerra em minutos. Meu corpo entrava em alerta antes da minha cabeça processar o que estava acontecendo. Só de saber disso, já consigo pedir um tempo antes de continuar a briga. Valeu, galera.'
  },
  {
    id: '6',
    name: 'Bianca Ferraz',
    handle: '@bianca.ferraz.b',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    category: 'autossabotagem',
    highlight: 'Cheguei na parte da autossabotagem e levei um susto!',
    text: 'Li achando que não era pra mim, até chegar na parte da autossabotagem e travar — era exatamente o que eu fazia. Por incrível que pareça, levei um susto (kkk). Agora consigo perceber o impulso antes de agir.'
  },
  {
    id: '7',
    name: 'Camila Medeiros',
    handle: '@camila_medeiros_fit',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    category: 'ciume',
    highlight: 'Parece que tirou um peso de 100kg das minhas costas',
    text: 'Eu ficava o dia todo fiscalizando online, vendo quem ele seguia... era um tormento psíquico. Entender a amígdala e o hormônio do cortisol me fez enxergar que era um medo meu de rejeição. Em 4 dias ouvindo no carro eu desativei esse hábito.'
  },
  {
    id: '8',
    name: 'Juliana Paes e Henrique',
    handle: '@casal_henrique_ju',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    category: 'brigas',
    highlight: 'Salva relacionamentos de verdade!',
    text: 'Nós estávamos conversando sobre divórcio no mês passado. O áudio fez a gente entender o padrão dos 100 BPM. Agora quando um percebe a alteração de voz, a gente aciona a pausa de 20 min sem rancor.'
  },
  {
    id: '9',
    name: 'Patrícia Siqueira',
    handle: '@paticia.siq',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    category: 'autossabotagem',
    highlight: 'Paguei R$ 17,90 e valeu mais que R$ 2.000 em terapia',
    text: 'Muito prático! Sem enrolação acadêmica. Você ouve e imediatamente se reconhece nos exemplos. Os 3 bônus são fantásticos, principalmente o Raio-X do Gatilho.'
  }
];

export const WHATSAPP_TESTIMONIALS = [
  {
    id: 'w1',
    name: 'Juliana M.',
    time: '14:22',
    date: 'Hoje',
    message: 'Isabella boa tarde! Passei só pra te agradecer... ouvi o audiobook no caminho do trabalho ontem e apliquei o freio dos 100 BPM quando meu noivo se atrasou. Pela primeira vez em 2 anos nós NÃO brigamos! Foi surreal ver a reação dele quando respondi com calma.',
    verifiedBadge: true
  },
  {
    id: 'w2',
    name: 'Fernanda R.',
    time: '19:05',
    date: 'Ontem',
    message: 'Dra, o Bônus do Raio-X do Gatilho salvou meu final de semana. Eu descobri que meu gatilho com celular nem era o que ele estava olhando, era a sensação de ser ignorada da minha infância. Chorei de alívio por entender isso.',
    verifiedBadge: true
  },
  {
    id: 'w3',
    name: 'Renata Castro',
    time: '09:41',
    date: 'Terça-feira',
    message: 'Comprei achando que por R$ 17,90 seria um PDF simples de 5 páginas kkkkk e me surpreendi DEMAIS. O audiobook é super bem gravado e direto. Já recomendei pras minhas amigas no grupo!',
    verifiedBadge: true
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Preciso ter experiência ou entender de psicologia para usar?',
    answer: 'Não! O material foi feito justamente para quem nunca estudou neurociência ou psicologia. A linguagem é direta, clara e livre de termos técnicos chatos. Você só precisa topar se observar um pouco mais de perto e seguir o método prático.'
  },
  {
    id: 'faq-2',
    question: 'Como eu recebo o acesso ao produto?',
    answer: 'Assim que a compra é confirmada (pelo Pix é imediato), você recebe o acesso diretamente no seu e-mail. Você terá acesso vitalício à nossa Área de Membros Exclusiva para ouvir o Audiobook Completo de onde estiver, pelo celular ou computador.'
  },
  {
    id: 'faq-3',
    question: 'Funciona mesmo para o meu caso específico?',
    answer: 'Sim — porque o método não foca na situação pontual da briga, mas no mecanismo neurobiológico por trás dela. Não importa se seu padrão é ciúme reativo, impulso de explodir, adiar conversas sérias, ou se afastar e travar em silêncio. Todos vêm da mesma raiz: um gatilho pré-programado no seu cérebro. Ao entender o gatilho, você desarma a bomba antes do estopim.'
  },
  {
    id: 'faq-4',
    question: 'Quais são as formas de pagamento disponíveis?',
    answer: 'O pagamento é feito exclusivamente via Pix com liberação e aprovação imediata do seu acesso por e-mail, de forma 100% segura e criptografada.'
  },
  {
    id: 'faq-5',
    question: 'E se eu comprar e achar que não serviu para mim?',
    answer: 'Oferecemos uma Garantia Incondicional de 7 dias. Você pode acessar todo o conteúdo, testar as ferramentas e, se sentir que não mudou sua percepção, basta enviar uma mensagem e devolveremos 100% do seu dinheiro. O risco é inteiramente nosso.'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: '1. O que mais costuma desencadear o início de uma discussão ou um clima pesado no seu relacionamento?',
    options: [
      {
        label: 'Demora em responder mensagens, tom de voz diferente ou o uso misterioso do celular.',
        pattern: 'ciume',
        description: 'Gatilho de Desconfiança e Alerta de Ciúme',
        insightTitle: '📱 O Padrão da Hipervigilância Digital:',
        insight: 'Seu cérebro aprendeu a monitorar pequenos detalhes como uma forma de autoproteção. Para você, um atraso na resposta ou um celular virado não é apenas uma distração — sua mente interpreta como um sinal de afastamento, disparando a urgência de investigar para se proteger.'
      },
      {
        label: 'Discordâncias bobas do dia a dia (tarefas, atrasos) que escalam rápido para cobranças.',
        pattern: 'explosao',
        description: 'Gatilho de Irritabilidade e Tensão Acumulada',
        insightTitle: '⚡ O Efeito Panela de Pressão:',
        insight: 'A briga nunca é sobre a louça na pia ou o atraso em si. O que acontece é que você vai acumulando pequenas contrariedades em silêncio. Quando a gota d’água cai, toda a tensão reprimida transborda de uma vez, transformando um detalhe em tempestade.'
      },
      {
        label: 'Sensação de distância fria, desinteresse ou quando o parceiro se fecha e ignora.',
        pattern: 'afastamento',
        description: 'Gatilho de Rejeição e Abandono Silencioso',
        insightTitle: '❄️ A Ferida da Indiferença:',
        insight: 'Para o seu sistema emocional, o silêncio e a frieza do parceiro doem mais do que uma gritaria. Seu cérebro interpreta a ausência de afeto como uma ameaça de abandono, gerando uma dor visceral que te força a reagir ou se fechar para não sofrer.'
      },
      {
        label: 'Quando está tudo calmo demais e surge um medo inconsciente de que algo ruim vá acontecer.',
        pattern: 'autossabotagem',
        description: 'Gatilho de Autossabotagem por Ansiedade',
        insightTitle: '🌀 O Gatilho da Ansiedade Antecipada:',
        insight: 'Quando sua vida amorosa fica em paz por muito tempo, seu cérebro (que se acostumou com momentos de tensão) acha esse silêncio estranho. A mente cria cenários catastróficos e provoca pequenas crises só para reaver o controle antes de ser surpreendida.'
      }
    ]
  },
  {
    id: 2,
    question: '2. Quando o clima esquenta, qual é a primeira reação involuntária do seu corpo e cérebro?',
    options: [
      {
        label: 'Coração dispara (acima de 100 BPM), surge um nó no peito e uma urgência em tirar a limpo.',
        pattern: 'ciume',
        description: 'Ativação da Amígdala e Cortisol Alto',
        insightTitle: '🫀 O Sequestro Emocional dos 100 BPM:',
        insight: 'Quando sua frequência cardíaca ultrapassa 100 BPM, sua amígdala cerebral assume o comando e bloqueia temporariamente a lógica. O nó no peito e a urgência de interrogar são reações biológicas puras para tentar estancar a angústia desesperada no peito.'
      },
      {
        label: 'Calor súbito, nó na garganta e uma vontade incontrolável de desabafar e falar alto.',
        pattern: 'explosao',
        description: 'Perda Provisória do Córtex Pré-Frontal',
        insightTitle: '🔥 A Explosão do Córtex Desativado:',
        insight: 'A descarga súbita de adrenalina bloqueia temporariamente seu filtro racional. O nó na garganta e a necessidade de erguer a voz são a tentativa do seu organismo de descarregar uma pressão insuportável. Falar alto parece a única forma de não sufocar.'
      },
      {
        label: 'Sensação de estômago gelado, travamento e vontade imediata de se isolar ou sumir.',
        pattern: 'afastamento',
        description: 'Resposta de Congelamento do Sistema Nervoso',
        insightTitle: '🧊 A Resposta de Congelamento (Freeze):',
        insight: 'O seu sistema nervoso aciona o mecanismo primitivo de congelamento. O frio no estômago e o travamento acontecem porque seu cérebro entende que qualquer palavra naquele momento pode piorar o confronto, fazendo você se recolher para se proteger.'
      },
      {
        label: 'Aceleração de pensamentos negativos, choro compulsivo e sensação de desespero.',
        pattern: 'autossabotagem',
        description: 'Colapso Emocional por Medo do Término',
        insightTitle: '🌊 A Inundação de Cortisol e Medo:',
        insight: 'A ameaça percebida no relacionamento causa um colapso imediato no seu sistema de segurança. Sua mente projeta os piores cenários de término em milissegundos, e o choro involuntário é o recurso do seu corpo para tentar drenar a dor concentrada.'
      }
    ]
  },
  {
    id: 3,
    question: '3. Durante a discussão, como você costuma se comportar para se defender ou tentar ser ouvida(o)?',
    options: [
      {
        label: 'Faço perguntas repetitivas, investigo contradições e exijo explicações detalhadas.',
        pattern: 'ciume',
        description: 'Comportamento de Investigação Defensiva',
        insightTitle: '🕵️ A Busca por Certeza e Segurança:',
        insight: 'Você não faz perguntas exaustivas para vigiar por maldade, mas porque a incerteza te causa uma angústia física insuportável. Sua mente investiga cada palavra buscando a prova de segurança de que não está sendo enganada(o) ou desvalorizada(o).'
      },
      {
        label: 'Elevo o tom de voz, digo frases duras no impulso e depois me arrependo profundamente.',
        pattern: 'explosao',
        description: 'Comportamento de Ataque e Explosão Verbal',
        insightTitle: '🗣️ O Grito da Validação Ferida:',
        insight: 'Você eleva o tom e ataca com palavras afiadas porque sente que, se mantiver a calma, suas dores serão ignoradas ou minimizadas. A explosão é um grito do seu eu interior exigindo ser finalmente levado a sério e respeitado no relacionamento.'
      },
      {
        label: 'Dou o ombro frio, fecho a cara, fico sem falar por horas ou saio de perto sem avisar.',
        pattern: 'afastamento',
        description: 'Comportamento do Muro de Silêncio',
        insightTitle: '🛡️ A Estratégia do Escudo de Gelo:',
        insight: 'O silêncio prolongado não é um castigo para o outro, mas o seu único abrigo. Você se afasta e fecha a comunicação porque sente que suas palavras seriam usadas contra você ou porque precisa de tempo para reconstruir sua dignidade ferida.'
      },
      {
        label: 'Digo frases como "então é melhor terminar" ou "você não liga pra mim", testando o outro.',
        pattern: 'autossabotagem',
        description: 'Comportamento de Teste de Vínculo',
        insightTitle: '⚓ O Teste Inconsciente de Vínculo:',
        insight: 'Ameaçar o término ou acusar o parceiro de não se importar é um pedido desesperado de socorro. No fundo, você está testando se o outro vai lutar por você e provar que seu medo do abandono não passa de um pesadelo.'
      }
    ]
  },
  {
    id: 4,
    question: '4. Qual é o pensamento mais cansativo e doloroso que você sente ao final de uma briga?',
    options: [
      {
        label: '"Tenho medo de que a minha paranoia e a falta de confiança destruam nossa relação de vez."',
        pattern: 'ciume',
        description: 'Objeção: Medo de Perder por Ciúme',
        insightTitle: '🧠 O Peso da Autocobrança Solitária:',
        insight: 'Esse pensamento martela porque você ama seu parceiro e enxerga o valor do relacionamento, mas se sente refém da ansiedade. A boa notícia é que o desarmamento do ciúme não exige esforço exaustivo, mas sim entender como desacelerar esse circuito ao ouvir o Audiobook.'
      },
      {
        label: '"Sinto vergonha por ter perdido a razão e medo de que ele(a) canse dos meus surtos."',
        pattern: 'explosao',
        description: 'Objeção: Culpa pela Perda de Controle',
        insightTitle: '💔 O Remorso do Pós-Explosão:',
        insight: 'A vergonha e a culpa que você sente provam que você não é uma pessoa má ou descontrolada. Você é apenas alguém sem as ferramentas biológicas de regulação no momento da crise. Ao ouvir o Audiobook, você entenderá como prevenir essa perda de razão.'
      },
      {
        label: '"Tenho a sensação esgotante de que estamos virando dois estranhos morando na mesma casa."',
        pattern: 'afastamento',
        description: 'Objeção: Distanciamento Afetivo Gradual',
        insightTitle: '🏠 A Convivência Sem Conexão:',
        insight: 'Transformar-se em estranhos sob o mesmo teto é a consequência do acúmulo de conversas mal encerradas. Essa distância dói porque a convivência vira burocracia, mas a escuta do Audiobook ativa os gatilhos certos para resgatar o afeto original.'
      },
      {
        label: '"Parece que por mais que eu tente, nunca sou suficiente e a qualquer momento vou ser trocada(o)."',
        pattern: 'autossabotagem',
        description: 'Objeção: Sensação de Insuficiência',
        insightTitle: '🥀 A Ferida da Insuficiência:',
        insight: 'Essa crença de não ser suficiente é uma distorção criada por feridas antigas que reaparecem nas brigas. Quando você compreende a dinâmica da sua mente ao escutar o Audiobook, esse sentimento de desvalorização se dissolve naturally.'
      }
    ]
  },
  {
    id: 5,
    question: '5. Se você pudesse transformar UMA prioridade nos próximos 7 dias com o Audiobook Antes da Explosão, qual seria?',
    options: [
      {
        label: 'Eliminar a ansiedade e a sensação de ciúme para ter paz mental e parar de vigiar.',
        pattern: 'ciume',
        description: 'Meta: Paz Mental e Controle do Ciúme',
        insightTitle: '🎧 O Efeito dessa Escuta no Audiobook:',
        insight: 'Ao ouvir os Capítulos do Audiobook focados em controle de gatilhos, você entenderá como interromper a desconfiança imediata. Você aprenderá a reaquietar a mente em segundos, resgatando a paz sem precisar checar ou controlar os passos do parceiro.'
      },
      {
        label: 'Aprender o freio imediato dos 100 BPM para nunca mais explodir ou falar o que não devia.',
        pattern: 'explosao',
        description: 'Meta: Autocontrole e Comunicação Calma',
        insightTitle: '🎧 O Efeito dessa Escuta no Audiobook:',
        insight: 'O capítulo focado no Protocolo dos 100 BPM funcionará como um freio de emergência no seu fone de ouvido. Você assimilará como pausar a descarga de adrenalina para manter a clareza e a elegância mesmo sob provocação.'
      },
      {
        label: 'Quebrar o muro de gelo e fazer meu parceiro voltar a conversar comigo com carinho e respeito.',
        pattern: 'afastamento',
        description: 'Meta: Reaproximação e Diálogo Leve',
        insightTitle: '🎧 O Efeito dessa Escuta no Audiobook:',
        insight: 'Ao escutar as técnicas de comunicação conectiva do Audiobook, você descobrirá como desarmar a postura defensiva do parceiro. Você aprenderá atitudes de abertura que quebram o gelo e devolvem o carinho às suas conversas.'
      },
      {
        label: 'Acabar com a autossabotagem e recuperar a segurança e a cumplicidade do início da relação.',
        pattern: 'autossabotagem',
        description: 'Meta: Segurança e Cumplicidade no Lar',
        insightTitle: '🎧 O Efeito dessa Escuta no Audiobook:',
        insight: 'A escuta guiada deste módulo vai atuar direto no seu sistema de segurança afetiva. Você entenderá como parar de criar tempestades em momentos de paz, restaurando aquela cumplicidade gostosa e sem medos do início do namoro/casamento.'
      }
    ]
  }
];
