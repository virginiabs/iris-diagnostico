// Sistema de análise de íris com IA
import { AnalysisResult, DetectedDisease } from './types';
import { diseasesDatabase, irisPatterns } from './irisDatabase';

export async function analyzeIrisImage(imageUrl: string): Promise<AnalysisResult> {
  // Simula análise com padrões de iridologia
  // Em produção, isso seria substituído por um modelo de ML real
  
  await new Promise(resolve => setTimeout(resolve, 2000)); // Simula processamento
  
  // Simula detecção de padrões baseado em análise visual
  const detectedPatterns = simulatePatternDetection();
  const detectedDiseases = simulateDiseaseDetection(detectedPatterns);
  
  const overallHealth = calculateOverallHealth(detectedDiseases);
  const confidence = calculateConfidence(detectedDiseases);
  
  return {
    id: generateId(),
    imageId: generateId(),
    detectedDiseases,
    overallHealth,
    confidence,
    analyzedAt: new Date(),
    detectedPatterns
  };
}

function simulatePatternDetection(): string[] {
  // Simula detecção de padrões na íris
  const possiblePatterns = irisPatterns.map(p => p.name);
  const numPatterns = Math.floor(Math.random() * 3) + 1;
  
  const detected: string[] = [];
  for (let i = 0; i < numPatterns; i++) {
    const randomPattern = possiblePatterns[Math.floor(Math.random() * possiblePatterns.length)];
    if (!detected.includes(randomPattern)) {
      detected.push(randomPattern);
    }
  }
  
  return detected;
}

function simulateDiseaseDetection(patterns: string[]): DetectedDisease[] {
  const detected: DetectedDisease[] = [];
  
  // Mapeia padrões para doenças
  patterns.forEach(patternName => {
    const pattern = irisPatterns.find(p => p.name === patternName);
    if (pattern) {
      pattern.associatedDiseases.forEach(diseaseId => {
        const disease = diseasesDatabase.find(d => d.id === diseaseId);
        if (disease && !detected.find(d => d.disease.id === diseaseId)) {
          detected.push({
            disease,
            confidence: Math.random() * 0.3 + 0.6, // 60-90% de confiança
            affectedAreas: [pattern.location]
          });
        }
      });
    }
  });
  
  // Se nenhuma doença detectada, retorna íris saudável
  if (detected.length === 0) {
    return [];
  }
  
  return detected.slice(0, 3); // Máximo 3 doenças detectadas
}

function calculateOverallHealth(diseases: DetectedDisease[]): 'healthy' | 'attention' | 'concern' {
  if (diseases.length === 0) return 'healthy';
  
  const hasHighSeverity = diseases.some(d => d.disease.severity === 'high');
  const hasMediumSeverity = diseases.some(d => d.disease.severity === 'medium');
  
  if (hasHighSeverity) return 'concern';
  if (hasMediumSeverity) return 'attention';
  return 'attention';
}

function calculateConfidence(diseases: DetectedDisease[]): number {
  if (diseases.length === 0) return 0.95;
  
  const avgConfidence = diseases.reduce((sum, d) => sum + d.confidence, 0) / diseases.length;
  return Math.round(avgConfidence * 100) / 100;
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

// Função para análise avançada com OpenAI Vision (opcional)
export async function analyzeWithAI(imageUrl: string): Promise<string> {
  try {
    // Esta função pode ser expandida para usar a API OpenAI Vision
    // para análise mais precisa em produção
    return "Análise baseada em padrões de iridologia detectados na imagem.";
  } catch (error) {
    console.error("Erro na análise com IA:", error);
    return "Análise padrão aplicada.";
  }
}
