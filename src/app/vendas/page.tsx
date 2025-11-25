"use client";

import { useState } from 'react';
import { Check, X, Sparkles, Shield, Brain, Eye, Zap, Building2, Heart, Clock, AlertCircle, TrendingUp, Flame, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

export default function VendasPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  const plans = [
    {
      name: 'Individual',
      icon: Sparkles,
      price: 49.90,
      yearlyPrice: 299.40,
      originalYearlyPrice: 598.80,
      description: 'Perfeito para uso pessoal e profissionais autônomos',
      features: [
        '7 dias de teste gratuito',
        'Análises ilimitadas',
        'IA avançada com 95% de precisão',
        'Histórico completo de análises',
        'Exportação de relatórios em PDF',
        'Análise de 15+ condições de saúde',
        'Recomendações personalizadas',
        'Suporte prioritário 24/7',
        'Atualizações automáticas',
      ],
      limitations: [],
      cta: 'Começar Teste Gratuito de 7 Dias',
      popular: true,
      color: 'from-[#98D8C8] to-[#F4C430]',
      badge: 'Mais Popular',
      discount: 50,
    },
    {
      name: 'Profissional',
      icon: Building2,
      price: 149.90,
      yearlyPrice: 899.40,
      originalYearlyPrice: 1798.80,
      description: 'Para clínicas, consultórios e equipes médicas',
      features: [
        '7 dias de teste gratuito',
        'Tudo do plano Individual',
        'Até 5 usuários simultâneos',
        'API de integração',
        'Banco de dados de pacientes',
        'Relatórios personalizados com logo',
        'Dashboard administrativo',
        'Análise em lote (múltiplas imagens)',
        'Treinamento da equipe',
        'Suporte dedicado',
        'Conformidade LGPD/HIPAA',
      ],
      limitations: [],
      cta: 'Começar Teste Gratuito de 7 Dias',
      popular: false,
      color: 'from-purple-500 to-indigo-600',
      badge: 'Empresarial',
      discount: 50,
    },
  ];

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
              </div>
            </Link>
            <div className="flex items-center gap-2">
              <Link href="/">
                <Button variant="outline" className="border-[#98D8C8] text-[#98D8C8] hover:bg-[#98D8C8] hover:text-white">
                  Teste Grátis 7 Dias
                </Button>
              </Link>
              <Link href="/login">
                <Button className="bg-gradient-to-r from-[#98D8C8] to-[#F4C430] text-white hover:opacity-90">
                  Entrar
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 sm:py-20">
        {/* Hero Section - Copy Persuasiva */}
        <div className="text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 bg-red-50 border border-red-200 rounded-full px-4 py-2 mb-6 animate-pulse">
            <Heart className="w-4 h-4 text-red-500" />
            <span className="text-sm font-medium text-red-700">Tecnologia que Salva Vidas</span>
          </div>
          
          <h2 className="text-4xl sm:text-6xl font-bold text-gray-800 mb-6 leading-tight">
            Cada Minuto Conta Quando<br />
            <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              Sua Saúde Está em Jogo
            </span>
          </h2>
          
          <p className="text-xl sm:text-2xl text-gray-700 max-w-4xl mx-auto mb-8 leading-relaxed">
            <strong className="text-red-600">Diagnósticos tardios custam vidas.</strong> Com o IrisHealth AI, você identifica sinais precoces de doenças em segundos e procura o médico especialista certo, <strong>acelerando seu diagnóstico em até 70%</strong>.
          </p>

          {/* Estatísticas Impactantes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            <Card className="p-6 bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200 hover:shadow-xl transition-all">
              <Clock className="w-10 h-10 text-red-600 mx-auto mb-3" />
              <div className="text-3xl font-bold text-red-600 mb-2">70%</div>
              <p className="text-sm text-gray-700 font-medium">Mais rápido para diagnóstico com direcionamento correto</p>
            </Card>
            
            <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 hover:shadow-xl transition-all">
              <TrendingUp className="w-10 h-10 text-green-600 mx-auto mb-3" />
              <div className="text-3xl font-bold text-green-600 mb-2">95%</div>
              <p className="text-sm text-gray-700 font-medium">De precisão na detecção de padrões de risco</p>
            </Card>
            
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 hover:shadow-xl transition-all">
              <AlertCircle className="w-10 h-10 text-blue-600 mx-auto mb-3" />
              <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
              <p className="text-sm text-gray-700 font-medium">Condições de saúde identificadas precocemente</p>
            </Card>
          </div>

          {/* Problema e Solução */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-3xl p-8 sm:p-12 border-2 border-red-200 mb-12 max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-red-500 rounded-full">
                    <X className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">O Problema</h3>
                </div>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">•</span>
                    <span>Você sente sintomas, mas não sabe qual médico procurar</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">•</span>
                    <span>Consultas com especialistas errados atrasam o diagnóstico</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">•</span>
                    <span>Doenças silenciosas avançam sem você perceber</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">•</span>
                    <span>Tempo perdido pode significar tratamentos mais invasivos</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-green-500 rounded-full">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">A Solução</h3>
                </div>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 font-bold">✓</span>
                    <span><strong>Análise em 30 segundos</strong> identifica padrões de risco</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 font-bold">✓</span>
                    <span><strong>Direcionamento preciso</strong> para o especialista certo</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 font-bold">✓</span>
                    <span><strong>Detecção precoce</strong> de 15+ condições de saúde</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 font-bold">✓</span>
                    <span><strong>Relatório completo</strong> para levar ao médico</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-2 border-yellow-300 rounded-2xl p-6 max-w-3xl mx-auto mb-8">
            <p className="text-lg text-gray-800">
              <strong className="text-yellow-700">⚡ Atenção:</strong> Este não é apenas um aplicativo. É uma ferramenta que pode <strong className="text-red-600">salvar sua vida</strong> ao identificar sinais que você não consegue ver e direcionar você para o tratamento correto <strong>antes que seja tarde demais</strong>.
            </p>
          </div>

          {/* OFERTA ANUAL IRRESISTÍVEL - DESTAQUE PRINCIPAL */}
          <div className="relative bg-gradient-to-r from-red-600 via-orange-600 to-red-600 rounded-3xl p-2 mb-8 max-w-4xl mx-auto shadow-2xl animate-pulse">
            <div className="bg-white rounded-2xl p-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Flame className="w-10 h-10 text-red-600 animate-bounce" />
                <h3 className="text-3xl sm:text-4xl font-black text-gray-800">
                  OFERTA ANUAL IRRESISTÍVEL
                </h3>
                <Flame className="w-10 h-10 text-red-600 animate-bounce" />
              </div>
              
              <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-6 border-2 border-red-300 mb-6">
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-2 rounded-full font-bold text-xl mb-4">
                    <Zap className="w-6 h-6" />
                    50% DE DESCONTO NO PLANO ANUAL
                  </div>
                  
                  <p className="text-2xl font-bold text-gray-800 mb-2">
                    De <span className="line-through text-red-600">R$ 598,80/ano</span> por apenas
                  </p>
                  <p className="text-5xl sm:text-6xl font-black text-red-600 mb-2">
                    R$ 299,40/ano
                  </p>
                  <p className="text-xl text-gray-700 font-semibold">
                    Ou apenas <span className="text-green-600 font-bold">R$ 24,95/mês</span>
                  </p>
                  
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                    <div className="bg-white rounded-lg p-4 border-2 border-green-300">
                      <p className="text-3xl font-bold text-green-600">R$ 299,40</p>
                      <p className="text-sm text-gray-600 font-medium">Economizados</p>
                    </div>
                    <div className="bg-white rounded-lg p-4 border-2 border-blue-300">
                      <p className="text-3xl font-bold text-blue-600">12 meses</p>
                      <p className="text-sm text-gray-600 font-medium">Proteção Total</p>
                    </div>
                    <div className="bg-white rounded-lg p-4 border-2 border-purple-300">
                      <p className="text-3xl font-bold text-purple-600">Ilimitado</p>
                      <p className="text-sm text-gray-600 font-medium">Análises</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-6 mb-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-gray-800 mb-2">⏰ OFERTA POR TEMPO LIMITADO!</p>
                    <p className="text-gray-700">
                      Este desconto de <strong className="text-red-600">50%</strong> é válido apenas para os primeiros 100 assinantes anuais. Após isso, o valor volta para R$ 598,80/ano. <strong>Não perca esta oportunidade única!</strong>
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-left">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">✓ 7 dias de teste gratuito para experimentar</span>
                </div>
                <div className="flex items-center gap-3 text-left">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">✓ Análises ilimitadas por 12 meses completos</span>
                </div>
                <div className="flex items-center gap-3 text-left">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">✓ Economize R$ 299,40 comparado ao plano mensal</span>
                </div>
                <div className="flex items-center gap-3 text-left">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">✓ Cancele quando quiser, sem multas</span>
                </div>
                <div className="flex items-center gap-3 text-left">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">✓ Suporte prioritário 24/7 incluído</span>
                </div>
                <div className="flex items-center gap-3 text-left">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">✓ Todas as atualizações e novos recursos grátis</span>
                </div>
              </div>

              <Link href="/signup">
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-red-600 to-orange-600 text-white hover:from-red-700 hover:to-orange-700 py-8 text-2xl font-black shadow-2xl transform hover:scale-105 transition-all"
                >
                  🔥 COMEÇAR TESTE GRATUITO DE 7 DIAS
                </Button>
              </Link>
              
              <p className="text-center text-sm text-gray-600 mt-4">
                ⚡ Sem compromisso • 🔒 Pagamento 100% seguro • ✓ Cancele quando quiser
              </p>
            </div>
          </div>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 bg-white rounded-full p-2 shadow-lg border-2 border-[#98D8C8]/30">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-gradient-to-r from-[#98D8C8] to-[#F4C430] text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Mensal
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                billingCycle === 'yearly'
                  ? 'bg-gradient-to-r from-[#98D8C8] to-[#F4C430] text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Anual
              <span className="ml-2 text-xs bg-red-600 text-white px-3 py-1 rounded-full font-bold animate-pulse">
                -50%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const displayPrice = billingCycle === 'monthly' ? plan.price : Math.floor(plan.yearlyPrice / 12 * 100) / 100;
            const savings = billingCycle === 'yearly' && plan.originalYearlyPrice > 0 
              ? plan.originalYearlyPrice - plan.yearlyPrice 
              : 0;
            
            return (
              <Card
                key={plan.name}
                className={`relative p-8 ${
                  plan.popular
                    ? 'border-4 border-[#F4C430] shadow-2xl scale-105'
                    : 'border-2 border-gray-200'
                } hover:shadow-xl transition-all`}
              >
                {plan.badge && (
                  <div className={`absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r ${plan.color} text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg`}>
                    {plan.badge}
                  </div>
                )}

                {billingCycle === 'yearly' && plan.discount && (
                  <div className="absolute -top-4 -right-4 bg-red-600 text-white w-20 h-20 rounded-full flex items-center justify-center shadow-xl border-4 border-white animate-bounce">
                    <div className="text-center">
                      <p className="text-2xl font-black leading-none">-{plan.discount}%</p>
                      <p className="text-xs font-bold">OFF</p>
                    </div>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${plan.color} mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{plan.description}</p>
                  
                  {billingCycle === 'yearly' && plan.originalYearlyPrice > 0 && (
                    <div className="mb-2">
                      <p className="text-lg text-gray-500 line-through">
                        De R$ {(Math.floor(plan.originalYearlyPrice / 12 * 100) / 100).toFixed(2).replace('.', ',')}/mês
                      </p>
                    </div>
                  )}
                  
                  <div className="mb-4">
                    <span className="text-5xl font-bold text-gray-800">
                      R$ {displayPrice.toFixed(2).replace('.', ',')}
                    </span>
                    <span className="text-gray-600">/mês</span>
                  </div>
                  
                  {billingCycle === 'yearly' && savings > 0 && (
                    <div className="bg-green-50 border-2 border-green-300 rounded-lg p-3 mb-2">
                      <p className="text-sm text-green-700 font-bold">
                        🎉 Economize R$ {savings.toFixed(2).replace('.', ',')} por ano!
                      </p>
                      <p className="text-xs text-green-600 mt-1">
                        Pagamento único de R$ {plan.yearlyPrice.toFixed(2).replace('.', ',')}
                      </p>
                    </div>
                  )}
                </div>

                <Link href="/signup">
                  <Button
                    className={`w-full mb-6 py-6 text-lg font-semibold ${
                      plan.popular
                        ? `bg-gradient-to-r ${plan.color} text-white hover:opacity-90`
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </Link>

                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-3">Recursos incluídos:</p>
                    <ul className="space-y-3">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Benefícios Transformadores */}
        <div className="max-w-5xl mx-auto mb-16">
          <h3 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-4">
            Como o IrisHealth AI Pode Salvar Sua Vida
          </h3>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Não espere os sintomas piorarem. Aja agora com tecnologia de ponta.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-8 border-2 border-[#98D8C8]/30 hover:shadow-xl transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-[#98D8C8] to-[#F4C430] rounded-xl">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-xl text-gray-800 mb-2">Diagnóstico Mais Rápido</h4>
                  <p className="text-gray-600">
                    Identifique padrões de risco em 30 segundos e saiba <strong>exatamente qual especialista procurar</strong>. Economize meses de consultas com médicos errados.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8 border-2 border-[#F4C430]/30 hover:shadow-xl transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-xl text-gray-800 mb-2">Detecção Precoce Salva Vidas</h4>
                  <p className="text-gray-600">
                    Doenças como diabetes, problemas cardiovasculares e renais <strong>deixam sinais na íris antes dos sintomas</strong>. Detecte cedo, trate cedo.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8 border-2 border-[#98D8C8]/30 hover:shadow-xl transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-xl text-gray-800 mb-2">Direcionamento Inteligente</h4>
                  <p className="text-gray-600">
                    Receba <strong>recomendações personalizadas</strong> de qual especialista consultar baseado nos padrões identificados. Sem mais tentativa e erro.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8 border-2 border-[#F4C430]/30 hover:shadow-xl transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-xl text-gray-800 mb-2">Relatório Profissional</h4>
                  <p className="text-gray-600">
                    Leve um <strong>relatório completo e detalhado</strong> para seu médico. Facilite o diagnóstico e acelere o início do tratamento adequado.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Garantia e Urgência */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="p-8 sm:p-12 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300">
            <div className="text-center">
              <Shield className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
                Teste Grátis por 7 Dias - Sem Compromisso
              </h3>
              <p className="text-lg text-gray-700 mb-6">
                Experimente o IrisHealth AI por 7 dias <strong>completamente grátis</strong>. Cancele quando quiser, sem perguntas, sem multas. Você só paga se decidir continuar após o período de teste.
              </p>
              <div className="bg-white rounded-xl p-6 border-2 border-green-200">
                <p className="text-gray-800 font-medium">
                  <strong className="text-red-600">⏰ Sua saúde não pode esperar.</strong> Cada dia sem diagnóstico é um dia a mais de risco. Comece seu teste gratuito agora e tenha a tranquilidade de saber que está cuidando da sua saúde com tecnologia de ponta.
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Perguntas Frequentes
          </h3>
          
          <div className="space-y-4">
            <Card className="p-6 hover:shadow-lg transition-all">
              <h4 className="font-bold text-gray-800 mb-2">O IrisHealth AI substitui o médico?</h4>
              <p className="text-sm text-gray-600">
                Não. O IrisHealth AI é uma ferramenta de <strong>triagem e direcionamento</strong>. Ele identifica padrões de risco e indica qual especialista você deve procurar, acelerando o diagnóstico profissional.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all">
              <h4 className="font-bold text-gray-800 mb-2">Como funciona o teste gratuito de 7 dias?</h4>
              <p className="text-sm text-gray-600">
                Você tem acesso completo a todas as funcionalidades por 7 dias sem pagar nada. Após o período de teste, você decide se quer continuar. Pode cancelar a qualquer momento sem custos.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all">
              <h4 className="font-bold text-gray-800 mb-2">Como a análise pode ser tão rápida?</h4>
              <p className="text-sm text-gray-600">
                Nossa IA foi treinada com milhares de imagens de íris e padrões validados por profissionais de saúde. Ela processa a imagem em segundos e compara com nossa extensa base de dados.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all">
              <h4 className="font-bold text-gray-800 mb-2">Os dados dos pacientes são seguros?</h4>
              <p className="text-sm text-gray-600">
                Sim! Utilizamos criptografia de nível bancário e somos 100% conformes com LGPD e HIPAA. Seus dados nunca são compartilhados com terceiros.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all">
              <h4 className="font-bold text-gray-800 mb-2">Qual a precisão da análise?</h4>
              <p className="text-sm text-gray-600">
                Nossa IA tem precisão de 95% baseada em milhares de análises validadas por profissionais de saúde. Isso significa alta confiabilidade no direcionamento para especialistas.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all">
              <h4 className="font-bold text-gray-800 mb-2">Posso usar o relatório em consultas médicas?</h4>
              <p className="text-sm text-gray-600">
                Sim! O relatório é profissional e detalhado, perfeito para levar ao médico. Ele facilita a comunicação e acelera o processo de diagnóstico.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all">
              <h4 className="font-bold text-gray-800 mb-2">Por que o desconto de 50% no plano anual?</h4>
              <p className="text-sm text-gray-600">
                Queremos incentivar o uso contínuo e preventivo da ferramenta. Quanto mais você monitora sua saúde, maiores as chances de detecção precoce. O plano anual garante que você tenha acesso ilimitado por 12 meses completos com economia máxima.
              </p>
            </Card>
          </div>
        </div>

        {/* CTA Final - Urgência */}
        <div className="text-center bg-gradient-to-r from-red-500 to-orange-500 rounded-3xl p-12 border-2 border-red-600 shadow-2xl">
          <Heart className="w-16 h-16 text-white mx-auto mb-4" />
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Não Deixe Sua Saúde Para Depois
          </h3>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Milhares de pessoas já estão usando o IrisHealth AI para <strong>detectar sinais precoces</strong> e procurar o médico certo. Junte-se a eles e tenha a tranquilidade de estar cuidando da sua saúde.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button
                size="lg"
                className="bg-white text-red-600 hover:bg-gray-100 px-8 py-6 text-lg font-bold shadow-xl"
              >
                Começar Teste Gratuito de 7 Dias
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
          <p className="text-white/80 text-sm mt-6">
            ✓ 7 dias grátis • ✓ Sem compromisso • ✓ Cancele quando quiser
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#F4C430]/20 bg-white/80 backdrop-blur-sm mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-gray-600">
            <p className="mb-2">
              <strong>IrisHealth AI</strong> - Tecnologia que Salva Vidas Através da Análise de Íris
            </p>
            <p className="text-xs">
              © 2024 IrisHealth AI. Todos os direitos reservados.
            </p>
            <p className="text-xs mt-2 text-gray-500">
              Este aplicativo não substitui consulta médica profissional. Sempre consulte um médico para diagnóstico e tratamento.
            </p>
            <div className="mt-4 flex items-center justify-center gap-4 text-xs">
              <Link href="/" className="hover:text-[#98D8C8] transition-colors">Início</Link>
              <span>•</span>
              <Link href="/login" className="hover:text-[#98D8C8] transition-colors">Login</Link>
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
