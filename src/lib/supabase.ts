import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Criar cliente apenas se as credenciais estiverem disponíveis
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Verificar se o Supabase está configurado
export const isSupabaseConfigured = () => {
  return supabaseUrl !== '' && supabaseAnonKey !== '';
};

// Tipos para o banco de dados
export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  subscription_tier: 'free' | 'individual' | 'professional';
  subscription_status: 'active' | 'inactive' | 'trial';
  created_at: string;
  trial_ends_at?: string;
}

export interface AnalysisHistory {
  id: string;
  user_id: string;
  image_url: string;
  result: any;
  created_at: string;
}
