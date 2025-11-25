"use client";

import { useState, useEffect } from 'react';
import { User, Mail, Calendar, CreditCard, Eye, ArrowLeft, Save, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase, isSupabaseConfigured, getUserProfile } from '@/lib/supabase';

export default function ProfilePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [profile, setProfile] = useState({
    fullName: '',
    email: '',
    createdAt: '',
    subscriptionTier: 'free' as 'free' | 'individual' | 'professional',
    analysesCount: 0,
    trialEndsAt: '',
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    if (!isSupabaseConfigured() || !supabase) {
      setError('Sistema não configurado.');
      setIsLoading(false);
      return;
    }

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/login');
        return;
      }

      // Buscar perfil completo do banco
      const userProfile = await getUserProfile(user.id);

      setProfile({
        fullName: userProfile?.full_name || user.user_metadata?.full_name || '',
        email: user.email || '',
        createdAt: new Date(user.created_at).toLocaleDateString('pt-BR'),
        subscriptionTier: userProfile?.subscription_tier || 'free',
        analysesCount: userProfile?.analyses_count || 0,
        trialEndsAt: userProfile?.trial_ends_at 
          ? new Date(userProfile.trial_ends_at).toLocaleDateString('pt-BR')
          : '',
      });
    } catch (err) {
      console.error('Erro ao carregar perfil:', err);
      setError('Erro ao carregar perfil.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsSaving(true);

    if (!isSupabaseConfigured() || !supabase) {
      setError('Sistema não configurado.');
      setIsSaving(false);
      return;
    }

    try {
      const { error: updateError } = await supabase.auth.updateUser({
        data: { full_name: profile.fullName }
      });

      if (updateError) {
        setError('Erro ao atualizar perfil.');
        return;
      }

      // Atualizar também na tabela user_profiles
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase
          .from('user_profiles')
          .update({ full_name: profile.fullName })
          .eq('id', user.id);
      }

      setSuccess('Perfil atualizado com sucesso!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Erro ao salvar:', err);
      setError('Erro ao salvar alterações.');
    } finally {
      setIsSaving(false);
    }
  };

  const tierInfo = {
    free: { name: 'Gratuito', color: 'bg-gray-100 text-gray-800 border-gray-300' },
    individual: { name: 'Individual', color: 'bg-blue-100 text-blue-800 border-blue-300' },
    professional: { name: 'Profissional', color: 'bg-purple-100 text-purple-800 border-purple-300' },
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
            <Link href="/dashboard">
              <Button variant="outline" className="border-[#98D8C8] text-[#98D8C8] hover:bg-[#98D8C8] hover:text-white">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Meu Perfil</h2>
          <p className="text-gray-600">Gerencie suas informações pessoais e preferências</p>
        </div>

        {/* Profile Card */}
        <Card className="p-6 mb-6 border-2 border-[#98D8C8]/30">
          <form onSubmit={handleSave} className="space-y-6">
            {/* Full Name */}
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-gray-700 font-medium">
                Nome Completo
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="fullName"
                  type="text"
                  value={profile.fullName}
                  onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                  className="pl-10 border-[#98D8C8]/30 focus:border-[#98D8C8] h-12"
                  required
                />
              </div>
            </div>

            {/* Email (read-only) */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700 font-medium">
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  className="pl-10 border-[#98D8C8]/30 bg-gray-50 h-12"
                  disabled
                />
              </div>
              <p className="text-xs text-gray-500">O email não pode ser alterado</p>
            </div>

            {/* Created At */}
            <div className="space-y-2">
              <Label className="text-gray-700 font-medium">
                Membro desde
              </Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  value={profile.createdAt}
                  className="pl-10 border-[#98D8C8]/30 bg-gray-50 h-12"
                  disabled
                />
              </div>
            </div>

            {/* Success/Error Messages */}
            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                {success}
              </div>
            )}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Save Button */}
            <Button
              type="submit"
              disabled={isSaving}
              className="w-full bg-gradient-to-r from-[#98D8C8] to-[#F4C430] hover:opacity-90 text-white h-12 text-base font-semibold"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Salvando...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5 mr-2" />
                  Salvar Alterações
                </>
              )}
            </Button>
          </form>
        </Card>

        {/* Subscription Card */}
        <Card className="p-6 border-2 border-[#F4C430]/30">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="w-5 h-5 text-[#F4C430]" />
            <h3 className="text-xl font-bold text-gray-800">Assinatura</h3>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-2">Plano Atual</p>
              <Badge className={tierInfo[profile.subscriptionTier].color}>
                {tierInfo[profile.subscriptionTier].name}
              </Badge>
            </div>
            <Link href="/pricing">
              <Button className="bg-gradient-to-r from-[#98D8C8] to-[#F4C430] hover:opacity-90 text-white">
                Fazer Upgrade
              </Button>
            </Link>
          </div>

          <div className="bg-[#98D8C8]/10 rounded-lg p-4 mb-4">
            <h4 className="font-semibold text-gray-800 mb-2">Estatísticas:</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• {profile.analysesCount} análises realizadas</li>
              {profile.trialEndsAt && (
                <li>• Período de teste até {profile.trialEndsAt}</li>
              )}
            </ul>
          </div>

          <div className="bg-[#98D8C8]/10 rounded-lg p-4">
            <h4 className="font-semibold text-gray-800 mb-2">Benefícios do Plano {tierInfo[profile.subscriptionTier].name}:</h4>
            {profile.subscriptionTier === 'free' && (
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• 3 análises por mês</li>
                <li>• Análise básica de íris</li>
                <li>• Detecção de padrões principais</li>
              </ul>
            )}
            {profile.subscriptionTier === 'individual' && (
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Análises ilimitadas</li>
                <li>• Relatórios em PDF</li>
                <li>• Histórico completo</li>
                <li>• Análise avançada com IA</li>
              </ul>
            )}
            {profile.subscriptionTier === 'professional' && (
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Tudo do plano Individual</li>
                <li>• Múltiplos pacientes</li>
                <li>• API de integração</li>
                <li>• Suporte prioritário</li>
              </ul>
            )}
            <p className="text-xs text-gray-600 mt-3">
              Faça upgrade para desbloquear mais recursos!
            </p>
          </div>
        </Card>
      </main>
    </div>
  );
}
