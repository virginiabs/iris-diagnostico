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
  analyses_count: number;
  trial_ends_at?: string;
  created_at: string;
  updated_at: string;
}

export interface AnalysisHistory {
  id: string;
  user_id: string;
  image_url: string;
  overall_health: 'healthy' | 'attention' | 'concern';
  confidence: number;
  detected_patterns: string[];
  detected_diseases: any[];
  created_at: string;
}

// Funções auxiliares para interagir com o banco
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  if (!supabase) return null;
  
  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', userId)
    .single();
  
  if (error) {
    console.error('Erro ao buscar perfil:', error);
    return null;
  }
  
  return data;
}

export async function createUserProfile(userId: string, email: string, fullName: string): Promise<boolean> {
  if (!supabase) return false;
  
  const { error } = await supabase
    .from('user_profiles')
    .insert({
      id: userId,
      email,
      full_name: fullName,
      subscription_tier: 'free',
      subscription_status: 'trial',
      trial_ends_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 dias
      analyses_count: 0
    });
  
  if (error) {
    console.error('Erro ao criar perfil:', error);
    return false;
  }
  
  return true;
}

export async function updateUserProfile(userId: string, updates: Partial<UserProfile>): Promise<boolean> {
  if (!supabase) return false;
  
  const { error } = await supabase
    .from('user_profiles')
    .update(updates)
    .eq('id', userId);
  
  if (error) {
    console.error('Erro ao atualizar perfil:', error);
    return false;
  }
  
  return true;
}

export async function saveAnalysis(
  userId: string,
  imageUrl: string,
  overallHealth: 'healthy' | 'attention' | 'concern',
  confidence: number,
  detectedPatterns: string[],
  detectedDiseases: any[]
): Promise<string | null> {
  if (!supabase) return null;
  
  const { data, error } = await supabase
    .from('analysis_history')
    .insert({
      user_id: userId,
      image_url: imageUrl,
      overall_health: overallHealth,
      confidence,
      detected_patterns: detectedPatterns,
      detected_diseases: detectedDiseases
    })
    .select('id')
    .single();
  
  if (error) {
    console.error('Erro ao salvar análise:', error);
    return null;
  }
  
  // Incrementar contador de análises
  await supabase.rpc('increment_analyses_count', { user_id: userId });
  
  return data.id;
}

export async function getAnalysisHistory(userId: string, limit: number = 10): Promise<AnalysisHistory[]> {
  if (!supabase) return [];
  
  const { data, error } = await supabase
    .from('analysis_history')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
  
  if (error) {
    console.error('Erro ao buscar histórico:', error);
    return [];
  }
  
  return data || [];
}

export async function getAnalysisStats(userId: string) {
  if (!supabase) return null;
  
  const { data, error } = await supabase
    .from('analysis_history')
    .select('overall_health, confidence')
    .eq('user_id', userId);
  
  if (error) {
    console.error('Erro ao buscar estatísticas:', error);
    return null;
  }
  
  const total = data.length;
  const healthy = data.filter(a => a.overall_health === 'healthy').length;
  const avgConfidence = total > 0 
    ? data.reduce((sum, a) => sum + a.confidence, 0) / total 
    : 0;
  
  return {
    total,
    healthy,
    avgConfidence: Math.round(avgConfidence * 100)
  };
}
