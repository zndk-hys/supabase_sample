'use server'

import { createSupabaseClient } from "@/lib/supabaseServer";
import { redirect } from 'next/navigation'

export default async function login(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '').trim();

  const supabase = await createSupabaseClient();

  const {error} = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw error;
  }

  redirect('/');
}