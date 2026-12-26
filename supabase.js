
import { createClient } from
'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// GANTI DENGAN PROJECT URL SUPABASE KAMU
const SUPABASE_URL = 'MASUKKAN_PROJECT_URL';

// GANTI DENGAN SUPABASE ANON/PUBLISHABLE KEY
const SUPABASE_KEY = 'MASUKKAN_PUBLISHABLE_KEY';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
