'use server'

import { supabase } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export async function toggleDone(id: number, isCompleted: boolean) {
  const { error } = await supabase
    .from('personal_todo_list')
    .update({is_completed: isCompleted})
    .eq('id', id);

  if (error) {
    throw error;
  }

  // キャッシュを破棄して一覧を更新
  revalidatePath('/');
}