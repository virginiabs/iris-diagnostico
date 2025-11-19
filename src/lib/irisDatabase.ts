// Base de dados de doenças e características da íris
import { Disease, IrisPattern } from './types';

export const irisPatterns: IrisPattern[] = [
  {
    name: "Anéis de Sódio",
    description: "Círculos brancos ao redor da íris",
    associatedDiseases: ["hipertensao", "problemas_cardiovasculares"],
    location: "Borda externa da íris"
  },
  {
    name: "Lacunas",
    description: "Pequenas aberturas ou buracos na íris",
    associatedDiseases: ["deficiencia_nutricional", "problemas_digestivos"],
    location: "Área digestiva (4-8h)"
  },
  {
    name: "Manchas Escuras",
    description: "Pigmentação escura irregular",
    associatedDiseases: ["toxinas_hepaticas", "problemas_renais"],
    location: "Zona ciliar"
  },
  {
    name: "Raios Radiais",
    description: "Linhas que irradiam do centro",
    associatedDiseases: ["estresse", "tensao_nervosa"],
    location: "Toda a íris"
  },
  {
    name: "Arco Senil",
    description: "Anel branco-acinzentado na borda",
    associatedDiseases: ["colesterol_alto", "problemas_circulatorios"],
    location: "Borda da íris"
  }
];

export const diseasesDatabase: Disease[] = [
  {
    id: "hipertensao",
    name: "Hipertensão",
    description: "Pressão arterial elevada que pode causar problemas cardiovasculares",
    irisCharacteristics: [
      "Anéis de sódio visíveis",
      "Vasos sanguíneos proeminentes",
      "Coloração avermelhada na zona ciliar"
    ],
    severity: "high",
    recommendations: [
      "Consulte um cardiologista",
      "Monitore a pressão arterial regularmente",
      "Reduza o consumo de sódio",
      "Pratique exercícios físicos regularmente"
    ]
  },
  {
    id: "diabetes",
    name: "Diabetes",
    description: "Distúrbio metabólico caracterizado por níveis elevados de glicose",
    irisCharacteristics: [
      "Manchas brancas na área pancreática",
      "Descoloração na zona digestiva",
      "Sinais de má circulação"
    ],
    severity: "high",
    recommendations: [
      "Consulte um endocrinologista",
      "Monitore os níveis de glicose",
      "Mantenha dieta balanceada",
      "Controle o peso corporal"
    ]
  },
  {
    id: "problemas_digestivos",
    name: "Problemas Digestivos",
    description: "Distúrbios no sistema gastrointestinal",
    irisCharacteristics: [
      "Lacunas na zona digestiva",
      "Descoloração na área intestinal",
      "Sinais de inflamação"
    ],
    severity: "medium",
    recommendations: [
      "Consulte um gastroenterologista",
      "Melhore a alimentação",
      "Aumente a ingestão de fibras",
      "Evite alimentos processados"
    ]
  },
  {
    id: "estresse",
    name: "Estresse Crônico",
    description: "Tensão prolongada que afeta o sistema nervoso",
    irisCharacteristics: [
      "Raios radiais pronunciados",
      "Contração pupilar irregular",
      "Sinais de tensão nervosa"
    ],
    severity: "medium",
    recommendations: [
      "Pratique técnicas de relaxamento",
      "Melhore a qualidade do sono",
      "Considere terapia ou aconselhamento",
      "Pratique atividades físicas"
    ]
  },
  {
    id: "colesterol_alto",
    name: "Colesterol Elevado",
    description: "Níveis altos de lipídios no sangue",
    irisCharacteristics: [
      "Arco senil presente",
      "Depósitos lipídicos visíveis",
      "Sinais na zona cardiovascular"
    ],
    severity: "medium",
    recommendations: [
      "Consulte um cardiologista",
      "Faça exames de sangue",
      "Reduza gorduras saturadas",
      "Aumente atividade física"
    ]
  },
  {
    id: "problemas_hepaticos",
    name: "Problemas Hepáticos",
    description: "Disfunções no fígado",
    irisCharacteristics: [
      "Manchas escuras na zona hepática",
      "Coloração amarelada",
      "Sinais de toxicidade"
    ],
    severity: "high",
    recommendations: [
      "Consulte um hepatologista",
      "Evite álcool",
      "Mantenha dieta saudável",
      "Faça exames de função hepática"
    ]
  },
  {
    id: "deficiencia_nutricional",
    name: "Deficiência Nutricional",
    description: "Falta de nutrientes essenciais",
    irisCharacteristics: [
      "Lacunas múltiplas",
      "Descoloração generalizada",
      "Sinais de má absorção"
    ],
    severity: "low",
    recommendations: [
      "Consulte um nutricionista",
      "Faça exames de sangue",
      "Melhore a dieta",
      "Considere suplementação"
    ]
  },
  {
    id: "problemas_renais",
    name: "Problemas Renais",
    description: "Disfunções nos rins",
    irisCharacteristics: [
      "Manchas na zona renal",
      "Sinais de retenção de líquidos",
      "Descoloração específica"
    ],
    severity: "high",
    recommendations: [
      "Consulte um nefrologista",
      "Aumente ingestão de água",
      "Reduza consumo de sal",
      "Faça exames de função renal"
    ]
  }
];

export function getDiseaseById(id: string): Disease | undefined {
  return diseasesDatabase.find(d => d.id === id);
}

export function searchDiseasesByCharacteristics(characteristics: string[]): Disease[] {
  return diseasesDatabase.filter(disease => 
    characteristics.some(char => 
      disease.irisCharacteristics.some(irisChar => 
        irisChar.toLowerCase().includes(char.toLowerCase())
      )
    )
  );
}
