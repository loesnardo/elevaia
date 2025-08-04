import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://fgscdmkswcpnecrvegta.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZnc2NkbWtzd2NwbmVjcnZlZ3RhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM5MjA5ODAsImV4cCI6MjA2OTQ5Njk4MH0.WK3pVJ62wTTTyvkQEbknswlsyqsuve9dPRcGkW7nb6E';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  name: string;
  avatar_url?: string;
  created_at?: string;
  updated_at?: string;
};