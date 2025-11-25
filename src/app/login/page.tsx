"use client";

import { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!isSupabaseConfigured() || !supabase) {
      setError('Sistema de autenticação não configurado. Entre em contato com o suporte.');
      return;
    }

    setIsLoading(true);

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError('Email ou senha incorretos. Tente novamente.');
        return;
      }

      if (data.user) {
        // Login bem-sucedido, redirecionar para dashboard
        router.push('/dashboard');
      }
    } catch (err) {
      setError('Erro ao fazer login. Tente novamente.');
      console.error('Erro no login:', err);
    } finally {
      setIsLoading(false);
    }
  };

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
          <p className="text-gray-600">Entre na sua conta</p>
        </div>

        {/* Login Card */}
        <Card className="p-8 border-2 border-[#98D8C8]/30 shadow-xl animate-in fade-in slide-in-from-bottom duration-700 delay-200 hover:shadow-2xl transition-shadow">
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email */}
            <div className="space-y-2 animate-in fade-in slide-in-from-left duration-500 delay-300">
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
            <div className="space-y-2 animate-in fade-in slide-in-from-left duration-500 delay-400">
              <Label htmlFor="password" className="text-gray-700 font-medium">
                Senha
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 transition-colors" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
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

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm animate-in fade-in slide-in-from-top duration-300">
                {error}
              </div>
            )}

            {/* Forgot Password */}
            <div className="text-right animate-in fade-in duration-500 delay-500">
              <Link
                href="/forgot-password"
                className="text-sm text-[#98D8C8] hover:text-[#F4C430] font-medium transition-colors"
              >
                Esqueceu a senha?
              </Link>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#98D8C8] to-[#F4C430] hover:opacity-90 text-white h-12 text-base font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg animate-in fade-in slide-in-from-bottom duration-500 delay-600"
            >
              {isLoading ? (
                'Entrando...'
              ) : (
                <>
                  Entrar
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6 animate-in fade-in duration-500 delay-700">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">ou</span>
            </div>
          </div>

          {/* Sign Up Link */}
          <div className="text-center animate-in fade-in duration-500 delay-800">
            <p className="text-gray-600 text-sm">
              Não tem uma conta?{' '}
              <Link
                href="/signup"
                className="text-[#98D8C8] hover:text-[#F4C430] font-semibold transition-colors"
              >
                Cadastre-se gratuitamente
              </Link>
            </p>
          </div>
        </Card>

        {/* Back to Home */}
        <div className="text-center mt-6 animate-in fade-in duration-500 delay-900">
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
