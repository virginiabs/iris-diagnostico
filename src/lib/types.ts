// Tipos para o sistema de análise de íris

export interface IrisImage {
  id: string;
  url: string;
  uploadedAt: Date;
  analyzed: boolean;
}

export interface Disease {
  id: string;
  name: string;
  description: string;
  irisCharacteristics: string[];
  severity: 'low' | 'medium' | 'high';
  recommendations: string[];
}

export interface AnalysisResult {
  id: string;
  imageId: string;
  detectedDiseases: DetectedDisease[];
  overallHealth: 'healthy' | 'attention' | 'concern';
  confidence: number;
  analyzedAt: Date;
  detectedPatterns: string[];
}

export interface DetectedDisease {
  disease: Disease;
  confidence: number;
  affectedAreas: string[];
}

export interface IrisPattern {
  name: string;
  description: string;
  associatedDiseases: string[];
  location: string;
}
