"use client";

import { useState } from 'react';
import { Mail, ArrowRight, CheckCircle, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!isSupabaseConfigured() || !supabase) {
      setError('Sistema de autenticação não configurado. Entre em contato com o suporte.');
      return;
    }

    setIsLoading(true);

    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (resetError) {
        setError('Erro ao enviar email de recuperação. Verifique o endereço e tente novamente.');
        return;
      }

      setSuccess(true);
    } catch (err) {
      setError('Erro ao processar solicitação. Tente novamente.');
      console.error('Erro na recuperação de senha:', err);
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F5F5DC] via-white to-[#98D8C8]/20 flex items-center justify-center p-4">
        <Card className="p-8 max-w-md w-full text-center border-2 border-green-500/30 shadow-xl">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Email Enviado!
          </h2>
          <p className="text-gray-600 mb-6">
            Enviamos um link de recuperação para <strong>{email}</strong>.
            Verifique sua caixa de entrada e spam.
          </p>
          <Link href="/login">
            <Button className="w-full bg-gradient-to-r from-[#98D8C8] to-[#F4C430] hover:opacity-90 text-white">
              Voltar para Login
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5DC] via-white to-[#98D8C8]/20 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-4">
            <div className="p-2 rounded-full bg-gradient-to-br from-[#98D8C8] to-[#F4C430]">
              <Eye className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-[#98D8C8] to-[#F4C430] bg-clip-text text-transparent">
              IrisHealth AI
            </h1>
          </Link>
          <p className="text-gray-600">Recuperar senha</p>
        </div>

        {/* Reset Password Card */}
        <Card className="p-8 border-2 border-[#98D8C8]/30 shadow-xl">
          <div className="mb-6 text-center">
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              Esqueceu sua senha?
            </h2>
            <p className="text-sm text-gray-600">
              Digite seu email e enviaremos um link para redefinir sua senha.
            </p>
          </div>

          <form onSubmit={handleResetPassword} className="space-y-6">
            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700 font-medium">
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 border-[#98D8C8]/30 focus:border-[#98D8C8] h-12"
                  required
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#98D8C8] to-[#F4C430] hover:opacity-90 text-white h-12 text-base font-semibold"
            >
              {isLoading ? (
                'Enviando...'
              ) : (
                <>
                  Enviar Link de Recuperação
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
          </form>

          {/* Back to Login */}
          <div className="text-center mt-6">
            <Link
              href="/login"
              className="text-sm text-[#98D8C8] hover:text-[#F4C430] font-medium"
            >
              ← Voltar para login
            </Link>
          </div>
        </Card>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-sm text-gray-600 hover:text-[#98D8C8] font-medium"
          >
            ← Voltar para página inicial
          </Link>
        </div>
      </div>
    </div>
  );
}
