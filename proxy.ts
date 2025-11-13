import { createSupabaseClient } from "@/lib/supabaseServer";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  const supabase = await createSupabaseClient();

  // 未ログインの場合は /login にリダイレクト
  if (request.nextUrl.pathname === '/') {
    const {data, error} = await supabase.auth.getClaims();

    if (error || !data) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }
}