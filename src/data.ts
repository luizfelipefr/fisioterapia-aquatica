import { Patient, AcademicMetadata } from "./types";

export const initialMetadata: AcademicMetadata = {
  academicName: "Felipe Souza",
  subject: "Fisioterapia Aquática",
  professor: "Profª. Maria Silva",
  date: "26/06/2026",
};

export const mariaData: Patient = {
  name: "Maria Genoveva",
  age: 63,
  profession: "Pedagoga",
  diagnoses: ["Artrose nas mãos"],
  complaints: [
    "Dor nas mãos com irradiação até o cotovelo",
    "Dor na região tibial bilateral",
    "Dor em ambos os tornozelos",
  ],
  history: {
    onset: "Dores iniciadas há aproximadamente 10 anos",
    past: [
      "COVID-19 (2 episódios)",
      "Cirurgia bariátrica há 4 anos",
      "Retirada da vesícula biliar",
    ],
    medications: [
      "Corus (hipertensão)",
      "Rosuvastatina (colesterol)",
      "Escitalopram (ansiolítico)",
      "Suplementação de vitaminas B e D",
    ],
    familyHistory: ["Histórico familiar de câncer"],
  },
  evaluation: {
    painScale: "Nota 8/10 em dias frios",
    physicalExam: [
      "Hálux direito com alteração dolorosa",
      "Edema (inchaço) em ambos os tornozelos",
    ],
    posture: "Preservada (OK)",
    balance: "Adequado (OK)",
    gait: "Compensação bilateral devido à dor nos pés",
    strengthAndROM: "Preservadas (Boa força e amplitude de movimento)",
  },
  objectives: [
    "Reduzir a dor articular nas mãos, cotovelo e pés",
    "Melhorar a mobilidade articular geral",
    "Diminuir o edema (inchaço) nos tornozelos",
    "Corrigir as compensações e melhorar o padrão da marcha",
    "Promover relaxamento muscular global",
  ],
  techniques: [
    {
      name: "Caminhada Terapêutica Assistida",
      description: "Caminhada em piscina aquecida em diferentes direções, focando na descarga de peso parcial.",
      benefit: "Reduz o impacto nas articulações doloridas e permite treinar o padrão correto de marcha sem dor.",
      hydroProperty: "Flutuação (Empuxo)",
    },
    {
      name: "Mobilização Articular das Mãos e Tornozelos",
      description: "Movimentos ativos e passivos de flexão/extensão das mãos e tornozelos imersos na água.",
      benefit: "A água aquecida melhora a maleabilidade dos tecidos e a flutuação elimina a gravidade, facilitando a ADM.",
      hydroProperty: "Temperatura (33°C) e Flutuação",
    },
    {
      name: "Alongamento Global em Flutuação",
      description: "Alongamentos assistidos com flutuadores (espaguetes) sob o quadril e braços.",
      benefit: "Reduz a tensão muscular nas pernas e costas, promovendo relaxamento e alívio das dores tibiais.",
      hydroProperty: "Flutuação e Temperatura",
    },
    {
      name: "Fortalecimento Muscular com Resistência Hidrodinâmica",
      description: "Exercícios de abrir/fechar as mãos e mover os braços contra a resistência natural da água.",
      benefit: "Fortalece os músculos do antebraço e mãos sem o estresse de cargas externas pesadas.",
      hydroProperty: "Viscosidade (Resistência)",
    },
    {
      name: "Treino de Equilíbrio e Propriocepção",
      description: "Apoio unipodal e transferência de peso na água, aproveitando perturbações leves.",
      benefit: "Estimula os receptores do tornozelo, auxiliando na redução do edema e na estabilização articular.",
      hydroProperty: "Pressão Hidrostática",
    }
  ],
  feedback: [
    "Melhora significativa da dor nas pernas após as sessões",
    "Sensação profunda de relaxamento muscular global",
    "Excelente adesão e bem-estar geral após o tratamento",
  ],
};

export const olsemarData: Patient = {
  name: "Olsemar Araújo",
  age: 67,
  profession: "Aposentado (ex-Operador de Máquinas)",
  diagnoses: ["AVC Isquêmico (20/01/2023)"],
  complaints: [
    "Deseja retornar à musculação",
    "Limitação de movimentação e força do membro superior direito (MSD)",
    "Deseja ganhar mais força e amplitude de movimento",
  ],
  history: {
    onset: "AVC Isquêmico sofrido em 20 de janeiro de 2023, restando sequela leve no lado direito.",
    past: ["Retirada das amígdalas (Amigdalectomia)"],
    medications: [
      "Losartana (pressão alta)",
      "Hidroclorotiazida (diurético)",
      "AAS (antiagregante plaquetário)",
      "Rosuvastatina (colesterol)",
    ],
    familyHistory: ["Diabetes Mellitus"],
  },
  evaluation: {
    painScale: "Sem dor relatada como queixa principal",
    physicalExam: [
      "Membro superior direito com déficit leve de força e mobilidade",
      "Membro superior esquerdo com força e funções preservadas",
    ],
    posture: "Dificuldade na troca postural (pé direito à frente do outro de forma rígida)",
    balance: "Bom equilíbrio estático",
    gait: "Compensação no lado direito com passadas alargadas (base de apoio aumentada)",
    strengthAndROM: "Boa força geral, porém com limitação funcional e menor ADM no braço direito",
  },
  objectives: [
    "Obter força muscular e aumentar amplitude de movimento (ADM) no braço direito",
    "Melhorar o equilíbrio dinâmico e segurança nas trocas posturais",
    "Aperfeiçoar o padrão da marcha, reduzindo a compensação lateral",
    "Promover independência funcional para retorno seguro à musculação",
  ],
  techniques: [
    {
      name: "Exercícios Ativos de Alcance e Coordenação",
      description: "Movimentos de empurrar, puxar e alcançar objetos flutuantes com o membro superior direito.",
      benefit: "A flutuação ajuda a sustentar o peso do braço afetado, permitindo treinar alcances que seriam difíceis em terra.",
      hydroProperty: "Flutuação Assistida",
    },
    {
      name: "Fortalecimento Muscular Hidrodinâmico",
      description: "Exercícios de flexão/abdução do braço utilizando palmares ou a própria mão aberta acelerando na água.",
      benefit: "A resistência da água é proporcional à velocidade aplicada, oferecendo um treino de força seguro e auto-regulado.",
      hydroProperty: "Viscosidade (Resistência)",
    },
    {
      name: "Treino de Trocas Posturais e Dissociação de Cinturas",
      description: "Exercícios de rotação de tronco e passos alternados na água, superando a inércia do líquido.",
      benefit: "Facilita a dissociação pélvica e escapular, reduzindo a rigidez adquirida pela sequela do AVC.",
      hydroProperty: "Inércia e Viscosidade",
    },
    {
      name: "Treino de Marcha e Alinhamento na Piscina",
      description: "Treino de caminhada focado na diminuição da largura da passada (base alargada) e oscilação dos braços.",
      benefit: "A densidade da água reduz o risco de quedas, dando confiança para estreitar a marcha e alternar os membros.",
      hydroProperty: "Densidade e Pressão Hidrostática",
    }
  ],
  feedback: [
    "Realiza ativamente exercícios recomendados em casa",
    "Relatou melhora perceptível na movimentação da mão direita",
    "Sente ganho gradual de força e maior confiança no braço",
    "Excelente motivação e adesão ao tratamento",
  ],
};

export const slidesData = [
  {
    id: 1,
    title: "Fisioterapia Aquática",
    subtitle: "Relato de Casos Clínicos",
    type: "cover",
  },
  {
    id: 2,
    title: "Paciente 1: Maria Genoveva",
    subtitle: "Identificação e Queixa Principal",
    type: "profile-maria",
  },
  {
    id: 3,
    title: "Histórico Clínico: Maria Genoveva",
    subtitle: "História Atual, Pregressa e Medicamentos",
    type: "history-maria",
  },
  {
    id: 4,
    title: "Avaliação Fisioterapêutica: Maria Genoveva",
    subtitle: "Exame Físico, Dor e Marcha",
    type: "evaluation-maria",
  },
  {
    id: 5,
    title: "Objetivos e Técnicas Utilizadas: Maria",
    subtitle: "Plano de Tratamento e Integração Hidrodinâmica",
    type: "techniques-maria",
  },
  {
    id: 6,
    title: "Evolução da Paciente: Maria Genoveva",
    subtitle: "Resultados e Feedback Clínico",
    type: "evolution-maria",
  },
  {
    id: 7,
    title: "Paciente 2: Olsemar Araújo",
    subtitle: "Identificação e Diagnóstico",
    type: "profile-olsemar",
  },
  {
    id: 8,
    title: "Histórico Clínico: Olsemar Araújo",
    subtitle: "Queixas e Antecedentes Patológicos",
    type: "history-olsemar",
  },
  {
    id: 9,
    title: "Avaliação Fisioterapêutica: Olsemar Araújo",
    subtitle: "Marcha, Equilíbrio e Trocas Posturais",
    type: "evaluation-olsemar",
  },
  {
    id: 10,
    title: "Objetivos e Técnicas Utilizadas: Olsemar",
    subtitle: "Reabilitação Neurofuncional e Fortalecimento Aquático",
    type: "techniques-olsemar",
  },
  {
    id: 11,
    title: "Evolução do Paciente: Olsemar Araújo",
    subtitle: "Melhoras Percebidas e Atividades Domiciliares",
    type: "evolution-olsemar",
  },
  {
    id: 12,
    title: "Conclusão",
    subtitle: "Benefícios da Reabilitação em Meio Aquático",
    type: "conclusion",
  },
];
