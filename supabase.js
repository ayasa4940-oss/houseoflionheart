
import { createClient } from
'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// SUPABASE PROJECT URL
const SUPABASE_URL = 'https://uwsjvrpthwnifahvzntu.supabase.co';

// SUPABASE PUBLISHABLE KEY
const SUPABASE_KEY = 'sb_publishable_2BBBfTAF4y24bSqqloiojw_MCk5Z5Q6';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
