import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = (supabaseUrl && supabaseAnonKey) 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

export type Assessment = {
  id: string;
  student_name: string;
  school_unit: string;
  teacher_name: string;
  assessment_date: string;
  created_at: string;
  updated_at: string;
};

export type AssessmentResponse = {
  id: string;
  assessment_id: string;
  question_number: number;
  response_data: Record<string, unknown>;
  observations: string;
  created_at: string;
  updated_at: string;
};
