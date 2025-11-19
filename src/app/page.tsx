"use client";

import { useState } from 'react';
import { Eye, Shield, Brain, Sparkles, CreditCard, BarChart3 } from 'lucide-react';
import IrisUploader from '@/components/custom/IrisUploader';
import ResultsDisplay from '@/components/custom/ResultsDisplay';
import { analyzeIrisImage } from '@/lib/irisAnalysis';
import { AnalysisResult } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

export default function Home() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [currentImage, setCurrentImage] = useState<string | null>(null);

  const handleImageUpload = async (imageUrl: string) => {
    setCurrentImage(imageUrl);
    setResult(null);
  };

  const handleAnalyze = async () => {
    if (!currentImage) return;
    
    setIsAnalyzing(true);
    try {
      const analysisResult = await analyzeIrisImage(currentImage);
      setResult(analysisResult);
    } catch (error) {
      console.error('Erro na análise:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleNewAnalysis = () => {
    setResult(null);
    setCurrentImage(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5DC] via-white to-[#98D8C8]/20">
      {/* Header */}
      <header className="border-b border-[#F4C430]/20 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-gradient-to-br from-[#98D8C8] to-[#F4C430]">
                <Eye className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-[#98D8C8] to-[#F4C430] bg-clip-text text-transparent">
                  IrisHealth AI
                </h1>
                <p className="text-xs sm:text-sm text-gray-600">Análise Inteligente de Íris</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/pricing">
                <Button variant="outline" className="border-[#F4C430] text-[#F4C430] hover:bg-[#F4C430] hover:text-white">
                  <CreditCard className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Planos</span>
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button className="bg-gradient-to-r from-[#98D8C8] to-[#F4C430] text-white hover:opacity-90">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Dashboard</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 sm:py-12">
        {!result ? (
          <div className="max-w-4xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-8 sm:mb-12">
              <div className="inline-flex items-center gap-2 bg-[#98D8C8]/10 border border-[#98D8C8]/30 rounded-full px-4 py-2 mb-4">
                <Sparkles className="w-4 h-4 text-[#F4C430]" />
                <span className="text-sm font-medium text-gray-700">Tecnologia de IA Avançada</span>
              </div>
              
              <h2 className="text-3xl sm:text-5xl font-bold text-gray-800 mb-4">
                Análise de Saúde pela Íris
              </h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mb-6">
                Identifique possíveis condições de saúde através da análise inteligente 
                de padrões na íris usando aprendizado de máquina
              </p>

              {/* CTA Pricing */}
              <div className="inline-flex items-center gap-4 bg-gradient-to-r from-[#98D8C8]/20 to-[#F4C430]/20 rounded-2xl p-4 border-2 border-[#F4C430]/30 mb-8">
                <div className="text-left">
                  <p className="text-sm font-semibold text-gray-800">
                    🎉 Oferta Especial: 7 dias grátis
                  </p>
                  <p className="text-xs text-gray-600">
                    Planos a partir de R$ 97/mês
                  </p>
                </div>
                <Link href="/pricing">
                  <Button className="bg-gradient-to-r from-[#98D8C8] to-[#F4C430] text-white hover:opacity-90">
                    Ver Planos
                  </Button>
                </Link>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 sm:mb-12">
              <Card className="p-4 sm:p-6 text-center border-2 border-[#98D8C8]/30 hover:border-[#98D8C8] transition-colors">
                <Brain className="w-8 h-8 sm:w-10 sm:h-10 text-[#98D8C8] mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">IA Avançada</h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Algoritmos de aprendizado de máquina para análise precisa
                </p>
              </Card>
              
              <Card className="p-4 sm:p-6 text-center border-2 border-[#F4C430]/30 hover:border-[#F4C430] transition-colors">
                <Eye className="w-8 h-8 sm:w-10 sm:h-10 text-[#F4C430] mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Iridologia</h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Baseado em padrões científicos de iridologia
                </p>
              </Card>
              
              <Card className="p-4 sm:p-6 text-center border-2 border-[#98D8C8]/30 hover:border-[#98D8C8] transition-colors">
                <Shield className="w-8 h-8 sm:w-10 sm:h-10 text-[#98D8C8] mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">100% Seguro</h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Seus dados são protegidos e nunca compartilhados
                </p>
              </Card>
            </div>

            {/* Upload Section */}
            <Card className="p-6 sm:p-8 border-2 border-[#F4C430]/30">
              <IrisUploader 
                onImageUpload={handleImageUpload}
                isAnalyzing={isAnalyzing}
              />
              
              {currentImage && !isAnalyzing && (
                <div className="mt-6 text-center">
                  <Button
                    onClick={handleAnalyze}
                    size="lg"
                    className="bg-gradient-to-r from-[#98D8C8] to-[#F4C430] hover:opacity-90 text-white text-base sm:text-lg px-8 sm:px-12 py-4 sm:py-6 rounded-xl shadow-lg"
                  >
                    <Brain className="w-5 h-5 mr-2" />
                    Iniciar Análise
                  </Button>
                  <p className="text-xs sm:text-sm text-gray-600 mt-3">
                    A análise levará alguns segundos
                  </p>
                </div>
              )}
            </Card>

            {/* Info Section */}
            <div className="mt-8 sm:mt-12 bg-gradient-to-r from-[#98D8C8]/10 to-[#F4C430]/10 rounded-2xl p-6 sm:p-8 border border-[#98D8C8]/20">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Como Funciona?</h3>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#98D8C8] to-[#F4C430] flex items-center justify-center text-white font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Carregue a Imagem</h4>
                    <p className="text-sm text-gray-600">
                      Faça upload de uma foto clara e bem iluminada da íris
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#98D8C8] to-[#F4C430] flex items-center justify-center text-white font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Análise Automática</h4>
                    <p className="text-sm text-gray-600">
                      Nossa IA processa a imagem identificando padrões e características
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#98D8C8] to-[#F4C430] flex items-center justify-center text-white font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Resultados Detalhados</h4>
                    <p className="text-sm text-gray-600">
                      Receba um relatório completo com possíveis condições e recomendações
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-600 mb-4">Confiado por profissionais de saúde</p>
              <div className="flex items-center justify-center gap-8 flex-wrap">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-500" />
                  <span className="text-sm font-medium text-gray-700">LGPD Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-500" />
                  <span className="text-sm font-medium text-gray-700">Criptografia SSL</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-500" />
                  <span className="text-sm font-medium text-gray-700">95% Precisão</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
                Resultados da Análise
              </h2>
              <Button
                onClick={handleNewAnalysis}
                variant="outline"
                className="border-[#98D8C8] text-[#98D8C8] hover:bg-[#98D8C8] hover:text-white"
              >
                Nova Análise
              </Button>
            </div>
            
            <ResultsDisplay result={result} />

            {/* Upgrade CTA */}
            <Card className="mt-8 p-6 bg-gradient-to-r from-[#98D8C8]/10 to-[#F4C430]/10 border-2 border-[#F4C430]/30">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    Quer análises ilimitadas e recursos avançados?
                  </h3>
                  <p className="text-sm text-gray-600">
                    Faça upgrade para o plano Individual e tenha acesso completo
                  </p>
                </div>
                <Link href="/pricing">
                  <Button className="bg-gradient-to-r from-[#98D8C8] to-[#F4C430] text-white hover:opacity-90">
                    Ver Planos
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#F4C430]/20 bg-white/80 backdrop-blur-sm mt-12 sm:mt-20">
        <div className="container mx-auto px-4 py-6 sm:py-8">
          <div className="text-center text-xs sm:text-sm text-gray-600">
            <p className="mb-2">
              <strong>IrisHealth AI</strong> - Análise de Saúde pela Íris
            </p>
            <p className="text-xs">
              Esta ferramenta é apenas informativa e não substitui consulta médica profissional.
              Sempre consulte um médico qualificado para diagnóstico e tratamento.
            </p>
            <div className="mt-4 flex items-center justify-center gap-4 text-xs">
              <Link href="/pricing" className="hover:text-[#98D8C8]">Planos e Preços</Link>
              <span>•</span>
              <Link href="/dashboard" className="hover:text-[#98D8C8]">Dashboard</Link>
              <span>•</span>
              <a href="#" className="hover:text-[#98D8C8]">Política de Privacidade</a>
              <span>•</span>
              <a href="#" className="hover:text-[#98D8C8]">Termos de Uso</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
