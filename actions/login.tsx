'use server'

import loginFormSchema from "@/lib/schemas/loginForm";
import { createSupabaseClient } from "@/lib/supabaseServer";
import { redirect } from 'next/navigation'
import { z } from "zod";

type LoginFields = z.infer<typeof loginFormSchema>;
type LoginFieldErrors = z.ZodFlattenedError<LoginFields>['fieldErrors'];

type LoginState = {
  fields?: Omit<LoginFields, 'password'> // パスワードは毎回入力
  fieldErrors?: LoginFieldErrors;
  formError?: string;
}

export default async function login(_prevState: LoginState, formData: FormData): Promise<LoginState> {
  const raw = {
    email: formData.get('email'),
    password: formData.get('password'),
  };

  const validationResult = loginFormSchema.safeParse(raw);
  if (!validationResult.success) {
    const flattenErrors = z.flattenError(validationResult.error);
    return {
      fields: {
        email: String(raw.email ?? ''),
      },
      fieldErrors: {
        ...flattenErrors.fieldErrors,
      }
    }
  }

  const supabase = await createSupabaseClient();

  const {email, password} = validationResult.data;
  const {error} = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return {
      fields: {
        email: String(raw.email ?? ''),
      },
      formError: 'メールアドレスまたはパスワードが違います',
    };
  }

  redirect('/');
}