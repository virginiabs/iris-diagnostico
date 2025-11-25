"use client";

import { useState, useEffect } from 'react';
import { Eye, Brain, Sparkles } from 'lucide-react';
import IrisUploader from '@/components/custom/IrisUploader';
import ResultsDisplay from '@/components/custom/ResultsDisplay';
import { analyzeIrisImage } from '@/lib/irisAnalysis';
import { AnalysisResult } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { supabase, isSupabaseConfigured, saveAnalysis } from '@/lib/supabase';

export default function Home() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    if (!isSupabaseConfigured() || !supabase) return;
    
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
    setUserId(user?.id || null);
  };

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
      
      // Salvar análise no Supabase se usuário estiver autenticado
      if (isAuthenticated && userId && isSupabaseConfigured() && supabase) {
        await saveAnalysis(
          userId,
          currentImage,
          analysisResult.overallHealth,
          analysisResult.confidence,
          analysisResult.detectedPatterns,
          analysisResult.detectedDiseases
        );
      }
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
      <header className="border-b border-[#F4C430]/20 bg-white/80 backdrop-blur-sm sticky top-0 z-50 transition-all duration-300">
        <div className="container mx-auto px-4 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-gradient-to-br from-[#98D8C8] to-[#F4C430] transition-transform duration-300 hover:scale-110">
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
              {isAuthenticated ? (
                <Link href="/dashboard">
                  <Button className="bg-gradient-to-r from-[#98D8C8] to-[#F4C430] text-white hover:opacity-90 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                    Dashboard
                  </Button>
                </Link>
              ) : (
                <>
                  <Link href="/login">
                    <Button variant="outline" className="border-[#98D8C8] text-[#98D8C8] hover:bg-[#98D8C8] hover:text-white transition-all duration-300 hover:scale-105">
                      <span className="hidden sm:inline">Entrar</span>
                      <span className="sm:hidden">Login</span>
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button className="bg-gradient-to-r from-[#98D8C8] to-[#F4C430] text-white hover:opacity-90 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                      <span className="hidden sm:inline">Cadastrar</span>
                      <span className="sm:hidden">Sign Up</span>
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 sm:py-12">
        {!result ? (
          <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Hero Section */}
            <div className="text-center mb-8 sm:mb-12">
              <div className="inline-flex items-center gap-2 bg-[#98D8C8]/10 border border-[#98D8C8]/30 rounded-full px-4 py-2 mb-4 animate-in fade-in slide-in-from-top duration-500">
                <Sparkles className="w-4 h-4 text-[#F4C430] animate-pulse" />
                <span className="text-sm font-medium text-gray-700">Tecnologia de IA Avançada</span>
              </div>
              
              <h2 className="text-3xl sm:text-5xl font-bold text-gray-800 mb-4 animate-in fade-in slide-in-from-bottom duration-700">
                Análise de Saúde pela Íris
              </h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mb-6 animate-in fade-in slide-in-from-bottom duration-700 delay-100">
                Identifique possíveis condições de saúde através da análise inteligente 
                de padrões na íris usando aprendizado de máquina
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 sm:mb-12">
              <Card className="p-4 sm:p-6 text-center border-2 border-[#98D8C8]/30 hover:border-[#98D8C8] transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-in fade-in slide-in-from-bottom duration-700 delay-300">
                <Brain className="w-8 h-8 sm:w-10 sm:h-10 text-[#98D8C8] mx-auto mb-3 transition-transform duration-300 hover:scale-110" />
                <h3 className="font-semibold text-gray-800 mb-2">IA Avançada</h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Algoritmos de aprendizado de máquina para análise precisa
                </p>
              </Card>
              
              <Card className="p-4 sm:p-6 text-center border-2 border-[#F4C430]/30 hover:border-[#F4C430] transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-in fade-in slide-in-from-bottom duration-700 delay-400">
                <Eye className="w-8 h-8 sm:w-10 sm:h-10 text-[#F4C430] mx-auto mb-3 transition-transform duration-300 hover:scale-110" />
                <h3 className="font-semibold text-gray-800 mb-2">Iridologia</h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Baseado em padrões científicos de iridologia
                </p>
              </Card>
              
              <Card className="p-4 sm:p-6 text-center border-2 border-[#98D8C8]/30 hover:border-[#98D8C8] transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-in fade-in slide-in-from-bottom duration-700 delay-500">
                <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-green-500 mx-auto mb-3 transition-transform duration-300 hover:scale-110" />
                <h3 className="font-semibold text-gray-800 mb-2">95% Precisão</h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Alta confiabilidade validada por profissionais
                </p>
              </Card>
            </div>

            {/* Upload Section */}
            <Card className="p-6 sm:p-8 border-2 border-[#F4C430]/30 animate-in fade-in slide-in-from-bottom duration-700 delay-600 hover:shadow-xl transition-all">
              <IrisUploader 
                onImageUpload={handleImageUpload}
                isAnalyzing={isAnalyzing}
              />
              
              {currentImage && !isAnalyzing && (
                <div className="mt-6 text-center animate-in fade-in slide-in-from-bottom duration-500">
                  <Button
                    onClick={handleAnalyze}
                    size="lg"
                    className="bg-gradient-to-r from-[#98D8C8] to-[#F4C430] hover:opacity-90 text-white text-base sm:text-lg px-8 sm:px-12 py-4 sm:py-6 rounded-xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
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
            <div className="mt-8 sm:mt-12 bg-gradient-to-r from-[#98D8C8]/10 to-[#F4C430]/10 rounded-2xl p-6 sm:p-8 border border-[#98D8C8]/20 animate-in fade-in slide-in-from-bottom duration-700 delay-700">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Como Funciona?</h3>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex gap-3 sm:gap-4 animate-in fade-in slide-in-from-left duration-500 delay-100">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#98D8C8] to-[#F4C430] flex items-center justify-center text-white font-bold transition-transform duration-300 hover:scale-110">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Carregue a Imagem</h4>
                    <p className="text-sm text-gray-600">
                      Faça upload de uma foto clara e bem iluminada da íris
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-3 sm:gap-4 animate-in fade-in slide-in-from-left duration-500 delay-200">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#98D8C8] to-[#F4C430] flex items-center justify-center text-white font-bold transition-transform duration-300 hover:scale-110">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Análise Automática</h4>
                    <p className="text-sm text-gray-600">
                      Nossa IA processa a imagem identificando padrões e características
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-3 sm:gap-4 animate-in fade-in slide-in-from-left duration-500 delay-300">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#98D8C8] to-[#F4C430] flex items-center justify-center text-white font-bold transition-transform duration-300 hover:scale-110">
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
          </div>
        ) : (
          <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom duration-700">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
                Resultados da Análise
              </h2>
              <Button
                onClick={handleNewAnalysis}
                variant="outline"
                className="border-[#98D8C8] text-[#98D8C8] hover:bg-[#98D8C8] hover:text-white transition-all duration-300 hover:scale-105"
              >
                Nova Análise
              </Button>
            </div>
            
            <ResultsDisplay result={result} />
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
              <Link href="/vendas" className="hover:text-[#98D8C8] transition-colors">Planos e Preços</Link>
              <span>•</span>
              <Link href="/dashboard" className="hover:text-[#98D8C8] transition-colors">Dashboard</Link>
              <span>•</span>
              <a href="#" className="hover:text-[#98D8C8] transition-colors">Política de Privacidade</a>
              <span>•</span>
              <a href="#" className="hover:text-[#98D8C8] transition-colors">Termos de Uso</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
