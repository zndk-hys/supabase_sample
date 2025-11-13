'use server'

import { createSupabaseClient } from "@/lib/supabaseServer";

export default async function login() {
  const supabase = await createSupabaseClient();

  const {error} = await supabase.auth.signOut();

  if (error) {
    throw error;
  }
}