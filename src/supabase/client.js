import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://xpimsyqcmjrfsdevhkqb.supabase.co";
const supabaseKey = "sb_publishable_6_PXuX7B3Kxptb4bXmyyNA_f8nXsy0-";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);