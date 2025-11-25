"use client";

import { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase, isSupabaseConfigured, createUserProfile } from '@/lib/supabase';

export default function SignUpPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validações
    if (password !== confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }

    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    if (!isSupabaseConfigured() || !supabase) {
      setError('Sistema de autenticação não configurado. Entre em contato com o suporte.');
      return;
    }

    setIsLoading(true);

    try {
      // Criar usuário no Supabase Auth
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      });

      if (signUpError) {
        if (signUpError.message.includes('already registered')) {
          setError('Este email já está cadastrado. Faça login.');
        } else {
          setError('Erro ao criar conta. Tente novamente.');
        }
        return;
      }

      if (data.user) {
        // Criar perfil do usuário no banco
        await createUserProfile(data.user.id, email, fullName);
        
        setSuccess(true);
        // Redirecionar após 2 segundos
        setTimeout(() => {
          router.push('/dashboard');
        }, 2000);
      }
    } catch (err) {
      setError('Erro ao criar conta. Tente novamente.');
      console.error('Erro no cadastro:', err);
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F5F5DC] via-white to-[#98D8C8]/20 flex items-center justify-center p-4">
        <Card className="p-8 max-w-md w-full text-center border-2 border-green-500/30 shadow-xl animate-in fade-in zoom-in duration-500">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-in zoom-in duration-700">
            <Check className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2 animate-in fade-in slide-in-from-bottom duration-500 delay-200">
            Conta criada com sucesso!
          </h2>
          <p className="text-gray-600 mb-4 animate-in fade-in slide-in-from-bottom duration-500 delay-300">
            Bem-vindo ao IrisHealth AI. Redirecionando para o dashboard...
          </p>
          <div className="animate-pulse">
            <div className="h-2 bg-gradient-to-r from-[#98D8C8] to-[#F4C430] rounded-full"></div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5DC] via-white to-[#98D8C8]/20 flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom duration-700">
        {/* Logo/Header */}
        <div className="text-center mb-8 animate-in fade-in slide-in-from-top duration-500">
          <Link href="/" className="inline-flex items-center gap-3 mb-4 transition-transform duration-300 hover:scale-105">
            <div className="p-2 rounded-full bg-gradient-to-br from-[#98D8C8] to-[#F4C430]">
              <Eye className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-[#98D8C8] to-[#F4C430] bg-clip-text text-transparent">
              IrisHealth AI
            </h1>
          </Link>
          <p className="text-gray-600">Crie sua conta gratuitamente</p>
        </div>

        {/* Sign Up Card */}
        <Card className="p-8 border-2 border-[#98D8C8]/30 shadow-xl animate-in fade-in slide-in-from-bottom duration-700 delay-200 hover:shadow-2xl transition-shadow">
          <form onSubmit={handleSignUp} className="space-y-5">
            {/* Full Name */}
            <div className="space-y-2 animate-in fade-in slide-in-from-left duration-500 delay-300">
              <Label htmlFor="fullName" className="text-gray-700 font-medium">
                Nome Completo
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 transition-colors" />
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Seu nome completo"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="pl-10 border-[#98D8C8]/30 focus:border-[#98D8C8] h-12 transition-all duration-300 focus:shadow-md"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2 animate-in fade-in slide-in-from-left duration-500 delay-400">
              <Label htmlFor="email" className="text-gray-700 font-medium">
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 transition-colors" />
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 border-[#98D8C8]/30 focus:border-[#98D8C8] h-12 transition-all duration-300 focus:shadow-md"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2 animate-in fade-in slide-in-from-left duration-500 delay-500">
              <Label htmlFor="password" className="text-gray-700 font-medium">
                Senha
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 transition-colors" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Mínimo 6 caracteres"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 border-[#98D8C8]/30 focus:border-[#98D8C8] h-12 transition-all duration-300 focus:shadow-md"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-2 animate-in fade-in slide-in-from-left duration-500 delay-600">
              <Label htmlFor="confirmPassword" className="text-gray-700 font-medium">
                Confirmar Senha
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 transition-colors" />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Digite a senha novamente"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="pl-10 pr-10 border-[#98D8C8]/30 focus:border-[#98D8C8] h-12 transition-all duration-300 focus:shadow-md"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm animate-in fade-in slide-in-from-top duration-300">
                {error}
              </div>
            )}

            {/* Terms */}
            <p className="text-xs text-gray-600 animate-in fade-in duration-500 delay-700">
              Ao criar uma conta, você concorda com nossos{' '}
              <Link href="#" className="text-[#98D8C8] hover:text-[#F4C430] font-medium transition-colors">
                Termos de Uso
              </Link>{' '}
              e{' '}
              <Link href="#" className="text-[#98D8C8] hover:text-[#F4C430] font-medium transition-colors">
                Política de Privacidade
              </Link>
              .
            </p>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#98D8C8] to-[#F4C430] hover:opacity-90 text-white h-12 text-base font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg animate-in fade-in slide-in-from-bottom duration-500 delay-800"
            >
              {isLoading ? (
                'Criando conta...'
              ) : (
                <>
                  Criar Conta Gratuita
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6 animate-in fade-in duration-500 delay-900">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">ou</span>
            </div>
          </div>

          {/* Login Link */}
          <div className="text-center animate-in fade-in duration-500 delay-1000">
            <p className="text-gray-600 text-sm">
              Já tem uma conta?{' '}
              <Link
                href="/login"
                className="text-[#98D8C8] hover:text-[#F4C430] font-semibold transition-colors"
              >
                Faça login
              </Link>
            </p>
          </div>
        </Card>

        {/* Back to Home */}
        <div className="text-center mt-6 animate-in fade-in duration-500 delay-1100">
          <Link
            href="/"
            className="text-sm text-gray-600 hover:text-[#98D8C8] font-medium transition-colors"
          >
            ← Voltar para página inicial
          </Link>
        </div>
      </div>
    </div>
  );
}
