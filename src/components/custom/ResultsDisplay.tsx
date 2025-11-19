"use client";

import { AnalysisResult } from '@/lib/types';
import { AlertCircle, CheckCircle, AlertTriangle, Eye, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface ResultsDisplayProps {
  result: AnalysisResult;
}

export default function ResultsDisplay({ result }: ResultsDisplayProps) {
  const healthIcons = {
    healthy: <CheckCircle className="w-8 h-8 text-green-500" />,
    attention: <AlertTriangle className="w-8 h-8 text-yellow-500" />,
    concern: <AlertCircle className="w-8 h-8 text-red-500" />
  };

  const healthColors = {
    healthy: 'from-green-500 to-emerald-500',
    attention: 'from-yellow-500 to-orange-500',
    concern: 'from-red-500 to-rose-500'
  };

  const healthMessages = {
    healthy: 'Íris Saudável',
    attention: 'Atenção Necessária',
    concern: 'Consulta Recomendada'
  };

  const severityColors = {
    low: 'bg-blue-100 text-blue-800 border-blue-300',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    high: 'bg-red-100 text-red-800 border-red-300'
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Status Geral */}
      <Card className="p-6 bg-gradient-to-br from-[#F5F5DC] to-white border-2 border-[#F4C430]">
        <div className="flex items-center gap-4 mb-4">
          {healthIcons[result.overallHealth]}
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gray-800">
              {healthMessages[result.overallHealth]}
            </h3>
            <p className="text-sm text-gray-600">
              Análise concluída em {result.analyzedAt.toLocaleTimeString()}
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold bg-gradient-to-r from-[#98D8C8] to-[#F4C430] bg-clip-text text-transparent">
              {Math.round(result.confidence * 100)}%
            </div>
            <p className="text-xs text-gray-600">Confiança</p>
          </div>
        </div>
        
        <Progress 
          value={result.confidence * 100} 
          className="h-2"
        />
      </Card>

      {/* Padrões Detectados */}
      {result.detectedPatterns.length > 0 && (
        <Card className="p-6 border-2 border-[#98D8C8]/30">
          <div className="flex items-center gap-2 mb-4">
            <Eye className="w-5 h-5 text-[#98D8C8]" />
            <h3 className="text-xl font-bold text-gray-800">Padrões Detectados</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {result.detectedPatterns.map((pattern, index) => (
              <Badge 
                key={index}
                variant="outline"
                className="bg-[#98D8C8]/10 border-[#98D8C8] text-gray-800"
              >
                {pattern}
              </Badge>
            ))}
          </div>
        </Card>
      )}

      {/* Doenças Detectadas */}
      {result.detectedDiseases.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#F4C430]" />
            <h3 className="text-xl font-bold text-gray-800">
              Condições Identificadas ({result.detectedDiseases.length})
            </h3>
          </div>

          {result.detectedDiseases.map((detected, index) => (
            <Card 
              key={index}
              className="p-6 border-l-4 hover:shadow-lg transition-shadow"
              style={{ borderLeftColor: detected.disease.severity === 'high' ? '#ef4444' : detected.disease.severity === 'medium' ? '#f59e0b' : '#3b82f6' }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="text-lg font-bold text-gray-800">
                      {detected.disease.name}
                    </h4>
                    <Badge className={severityColors[detected.disease.severity]}>
                      {detected.disease.severity === 'high' ? 'Alta' : detected.disease.severity === 'medium' ? 'Média' : 'Baixa'} Severidade
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    {detected.disease.description}
                  </p>
                </div>
                <div className="text-center sm:text-right">
                  <div className="text-2xl font-bold text-[#F4C430]">
                    {Math.round(detected.confidence * 100)}%
                  </div>
                  <p className="text-xs text-gray-600">Confiança</p>
                </div>
              </div>

              {/* Características na Íris */}
              <div className="mb-4">
                <h5 className="text-sm font-semibold text-gray-700 mb-2">
                  Características na Íris:
                </h5>
                <ul className="space-y-1">
                  {detected.disease.irisCharacteristics.map((char, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-[#98D8C8] mt-1">•</span>
                      <span>{char}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Áreas Afetadas */}
              <div className="mb-4">
                <h5 className="text-sm font-semibold text-gray-700 mb-2">
                  Áreas Afetadas:
                </h5>
                <div className="flex flex-wrap gap-2">
                  {detected.affectedAreas.map((area, i) => (
                    <Badge key={i} variant="secondary" className="bg-[#F5F5DC]">
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Recomendações */}
              <div className="bg-[#98D8C8]/10 rounded-lg p-4">
                <h5 className="text-sm font-semibold text-gray-700 mb-2">
                  Recomendações:
                </h5>
                <ul className="space-y-2">
                  {detected.disease.recommendations.map((rec, i) => (
                    <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-[#98D8C8] mt-0.5 flex-shrink-0" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-8 text-center border-2 border-green-200 bg-green-50">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            Íris Saudável!
          </h3>
          <p className="text-gray-600">
            Nenhuma condição preocupante foi detectada na análise.
            Continue mantendo hábitos saudáveis!
          </p>
        </Card>
      )}

      {/* Aviso Legal */}
      <Card className="p-4 bg-yellow-50 border-2 border-yellow-200">
        <div className="flex gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-yellow-800">
            <p className="font-semibold mb-1">Aviso Importante:</p>
            <p>
              Esta análise é baseada em padrões de iridologia e serve apenas como orientação.
              Não substitui diagnóstico médico profissional. Consulte sempre um médico qualificado.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
