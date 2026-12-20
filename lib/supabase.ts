import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_KEY!;

//this will be used for public call
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

//add authenticated client

export function createClerkSupabaseClient(
  getToken: () => Promise<string | null>,
) {
  //this is for tthenticated calls
  return createClient(supabaseUrl, supabaseAnonKey, {
    async accessToken() {
      return getToken();
    },
  });
}
