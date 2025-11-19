"use client";

import { useState, useEffect } from 'react';
import { Eye, History, TrendingUp, Shield, LogOut, Settings, Download, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export default function DashboardPage() {
  const [analyses, setAnalyses] = useState<any[]>([]);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [supabaseConfigured, setSupabaseConfigured] = useState(false);

  useEffect(() => {
    setSupabaseConfigured(isSupabaseConfigured());
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      // Simular carregamento de dados do usuário
      // Em produção, isso virá do Supabase
      setUserProfile({
        name: 'Dr. João Silva',
        email: 'joao@exemplo.com',
        subscription: 'Individual',
        analysesThisMonth: 47,
        totalAnalyses: 156,
      });

      // Simular histórico de análises
      setAnalyses([
        {
          id: '1',
          date: '2024-01-15',
          result: 'Saudável',
          confidence: 94,
          diseases: 0,
        },
        {
          id: '2',
          date: '2024-01-14',
          result: 'Atenção',
          confidence: 87,
          diseases: 2,
        },
        {
          id: '3',
          date: '2024-01-13',
          result: 'Saudável',
          confidence: 96,
          diseases: 0,
        },
      ]);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    window.location.href = '/';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F5F5DC] via-white to-[#98D8C8]/20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#98D8C8] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5DC] via-white to-[#98D8C8]/20">
      {/* Header */}
      <header className="border-b border-[#F4C430]/20 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-gradient-to-br from-[#98D8C8] to-[#F4C430]">
                <Eye className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-[#98D8C8] to-[#F4C430] bg-clip-text text-transparent">
                  IrisHealth AI
                </h1>
                <p className="text-xs sm:text-sm text-gray-600">Dashboard</p>
              </div>
            </Link>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Configurações
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Aviso de Supabase não configurado */}
        {!supabaseConfigured && (
          <div className="mb-8 p-4 bg-yellow-50 border-2 border-yellow-200 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-800 mb-1">
                  Banco de dados não configurado
                </h3>
                <p className="text-sm text-yellow-700 mb-2">
                  Para salvar suas análises e acessar recursos avançados, conecte sua conta do Supabase.
                </p>
                <p className="text-sm text-yellow-700">
                  Vá em <strong>Configurações do Projeto → Integrações → Conectar Supabase</strong>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Bem-vindo, {userProfile?.name}!
          </h2>
          <p className="text-gray-600">
            Plano: <span className="font-semibold text-[#98D8C8]">{userProfile?.subscription}</span>
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 border-2 border-[#98D8C8]/30">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-full bg-[#98D8C8]/20">
                <Eye className="w-6 h-6 text-[#98D8C8]" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-1">
              {userProfile?.analysesThisMonth}
            </h3>
            <p className="text-sm text-gray-600">Análises este mês</p>
          </Card>

          <Card className="p-6 border-2 border-[#F4C430]/30">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-full bg-[#F4C430]/20">
                <History className="w-6 h-6 text-[#F4C430]" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-1">
              {userProfile?.totalAnalyses}
            </h3>
            <p className="text-sm text-gray-600">Total de análises</p>
          </Card>

          <Card className="p-6 border-2 border-[#98D8C8]/30">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-full bg-green-500/20">
                <Shield className="w-6 h-6 text-green-500" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-1">95%</h3>
            <p className="text-sm text-gray-600">Precisão média</p>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Ações Rápidas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/">
              <Card className="p-6 border-2 border-[#98D8C8]/30 hover:border-[#98D8C8] transition-colors cursor-pointer">
                <Eye className="w-8 h-8 text-[#98D8C8] mb-3" />
                <h4 className="font-bold text-gray-800 mb-2">Nova Análise</h4>
                <p className="text-sm text-gray-600">
                  Faça upload de uma nova imagem de íris para análise
                </p>
              </Card>
            </Link>

            <Card className="p-6 border-2 border-[#F4C430]/30 hover:border-[#F4C430] transition-colors cursor-pointer">
              <Download className="w-8 h-8 text-[#F4C430] mb-3" />
              <h4 className="font-bold text-gray-800 mb-2">Exportar Relatórios</h4>
              <p className="text-sm text-gray-600">
                Baixe todos os seus relatórios em PDF
              </p>
            </Card>
          </div>
        </div>

        {/* Recent Analyses */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-800">Análises Recentes</h3>
            <Button variant="outline" size="sm">
              Ver Todas
            </Button>
          </div>

          <div className="space-y-4">
            {analyses.map((analysis) => (
              <Card key={analysis.id} className="p-6 border-2 border-gray-200 hover:border-[#98D8C8] transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-[#98D8C8]/20">
                      <Eye className="w-6 h-6 text-[#98D8C8]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">
                        Análise #{analysis.id}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {new Date(analysis.date).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
                      analysis.result === 'Saudável'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {analysis.result}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      Confiança: {analysis.confidence}%
                    </p>
                  </div>

                  <Button variant="outline" size="sm">
                    Ver Detalhes
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
