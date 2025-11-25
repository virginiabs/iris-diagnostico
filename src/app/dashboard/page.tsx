"use client";

import { useState, useEffect } from 'react';
import { Eye, BarChart3, FileText, TrendingUp, Calendar, User, LogOut, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase, isSupabaseConfigured, getAnalysisHistory, getAnalysisStats } from '@/lib/supabase';

interface AnalysisHistoryItem {
  id: string;
  created_at: string;
  overall_health: 'healthy' | 'attention' | 'concern';
  confidence: number;
  detected_diseases: any[];
}

export default function DashboardPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [userName, setUserName] = useState('');
  const [history, setHistory] = useState<AnalysisHistoryItem[]>([]);
  const [stats, setStats] = useState({ total: 0, healthy: 0, avgConfidence: 0 });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    if (!isSupabaseConfigured() || !supabase) {
      setIsLoading(false);
      return;
    }

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/login');
        return;
      }

      setUserName(user.user_metadata?.full_name || user.email?.split('@')[0] || 'Usuário');

      // Carregar histórico real do Supabase
      const analysisHistory = await getAnalysisHistory(user.id, 10);
      setHistory(analysisHistory.map(item => ({
        id: item.id,
        created_at: item.created_at,
        overall_health: item.overall_health,
        confidence: item.confidence,
        detected_diseases: item.detected_diseases || []
      })));

      // Carregar estatísticas reais
      const analysisStats = await getAnalysisStats(user.id);
      if (analysisStats) {
        setStats(analysisStats);
      }
    } catch (err) {
      console.error('Erro ao carregar dashboard:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    
    await supabase.auth.signOut();
    router.push('/');
  };

  const healthColors = {
    healthy: 'bg-green-100 text-green-800 border-green-300',
    attention: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    concern: 'bg-red-100 text-red-800 border-red-300',
  };

  const healthLabels = {
    healthy: 'Saudável',
    attention: 'Atenção',
    concern: 'Preocupante',
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F5F5DC] via-white to-[#98D8C8]/20 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#98D8C8] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5DC] via-white to-[#98D8C8]/20">
      {/* Header */}
      <header className="border-b border-[#F4C430]/20 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-gradient-to-br from-[#98D8C8] to-[#F4C430]">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-[#98D8C8] to-[#F4C430] bg-clip-text text-transparent">
                IrisHealth AI
              </h1>
            </Link>
            <div className="flex items-center gap-2">
              <Link href="/profile">
                <Button variant="outline" className="border-[#98D8C8] text-[#98D8C8] hover:bg-[#98D8C8] hover:text-white">
                  <User className="w-4 h-4 mr-2" />
                  Perfil
                </Button>
              </Link>
              <Button 
                onClick={handleLogout}
                variant="outline" 
                className="border-red-300 text-red-600 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Olá, {userName}! 👋
          </h2>
          <p className="text-gray-600">Bem-vindo ao seu dashboard de análises</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card className="p-6 border-2 border-[#98D8C8]/30 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <BarChart3 className="w-8 h-8 text-[#98D8C8]" />
              <Badge className="bg-[#98D8C8]/20 text-[#98D8C8] border-[#98D8C8]">
                Total
              </Badge>
            </div>
            <div className="text-3xl font-bold text-gray-800 mb-1">
              {stats.total}
            </div>
            <p className="text-sm text-gray-600">Análises Realizadas</p>
          </Card>

          <Card className="p-6 border-2 border-green-300 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8 text-green-600" />
              <Badge className="bg-green-100 text-green-800 border-green-300">
                Saúde
              </Badge>
            </div>
            <div className="text-3xl font-bold text-gray-800 mb-1">
              {stats.healthy}
            </div>
            <p className="text-sm text-gray-600">Resultados Saudáveis</p>
          </Card>

          <Card className="p-6 border-2 border-[#F4C430]/30 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <FileText className="w-8 h-8 text-[#F4C430]" />
              <Badge className="bg-[#F4C430]/20 text-[#F4C430] border-[#F4C430]">
                Média
              </Badge>
            </div>
            <div className="text-3xl font-bold text-gray-800 mb-1">
              {stats.avgConfidence}%
            </div>
            <p className="text-sm text-gray-600">Confiança Média</p>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <Link href="/">
            <Card className="p-6 border-2 border-[#98D8C8]/30 hover:border-[#98D8C8] hover:shadow-lg transition-all cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-gradient-to-br from-[#98D8C8] to-[#F4C430]">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">Nova Análise</h3>
                  <p className="text-sm text-gray-600">Fazer upload de nova imagem</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/pricing">
            <Card className="p-6 border-2 border-[#F4C430]/30 hover:border-[#F4C430] hover:shadow-lg transition-all cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-gradient-to-br from-[#F4C430] to-[#98D8C8]">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">Fazer Upgrade</h3>
                  <p className="text-sm text-gray-600">Desbloquear recursos premium</p>
                </div>
              </div>
            </Card>
          </Link>
        </div>

        {/* History Section */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-[#98D8C8]" />
            <h3 className="text-xl font-bold text-gray-800">Histórico de Análises</h3>
          </div>

          {history.length === 0 ? (
            <Card className="p-8 text-center border-2 border-[#98D8C8]/30">
              <Eye className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-800 mb-2">Nenhuma análise ainda</h4>
              <p className="text-sm text-gray-600 mb-4">
                Faça sua primeira análise para começar a acompanhar sua saúde
              </p>
              <Link href="/">
                <Button className="bg-gradient-to-r from-[#98D8C8] to-[#F4C430] hover:opacity-90 text-white">
                  Fazer Primeira Análise
                </Button>
              </Link>
            </Card>
          ) : (
            <div className="space-y-4">
              {history.map((item) => (
                <Card key={item.id} className="p-6 border-2 border-[#98D8C8]/30 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-full bg-[#98D8C8]/20">
                        <Eye className="w-6 h-6 text-[#98D8C8]" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-gray-800">
                            Análise de {new Date(item.created_at).toLocaleDateString('pt-BR')}
                          </h4>
                          <Badge className={healthColors[item.overall_health]}>
                            {healthLabels[item.overall_health]}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600">
                          {item.detected_diseases.length} condição(ões) detectada(s) • {Math.round(item.confidence * 100)}% confiança
                        </p>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      className="border-[#98D8C8] text-[#98D8C8] hover:bg-[#98D8C8] hover:text-white"
                    >
                      Ver Detalhes
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Upgrade CTA */}
        <Card className="p-8 bg-gradient-to-r from-[#98D8C8]/10 to-[#F4C430]/10 border-2 border-[#F4C430]/30">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-3">
              Desbloqueie Todo o Potencial
            </h3>
            <p className="text-gray-600 mb-6">
              Faça upgrade para o plano Individual e tenha acesso a análises ilimitadas, 
              relatórios em PDF, histórico completo e muito mais!
            </p>
            <Link href="/pricing">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-[#98D8C8] to-[#F4C430] hover:opacity-90 text-white"
              >
                Ver Planos e Preços
              </Button>
            </Link>
          </div>
        </Card>
      </main>
    </div>
  );
}
