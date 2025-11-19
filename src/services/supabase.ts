import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Lead {
  full_name: string;
  email: string;
  phone: string;
  program: string;
  city?: string;
  source?: string;
}

export async function submitLead(lead: Lead) {
  const { data, error } = await supabase
    .from('leads')
    .insert([lead]);

  if (error) {
    console.error('Error submitting lead:', error);
    throw error;
  }

  return data;
}
