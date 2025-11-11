'use server'

import { supabase } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export default async function addTodo(formData: FormData) {
  const title = String(formData.get('title') ?? '').trim();
  const notes = String(formData.get('notes') ?? '').trim();
  const dueDate = String(formData.get('due_date') ?? '').trim();

  // titleの必須チェック
  if (!title) {
    throw new Error('title is required');
  }

  // dueDateをUTCに変換
  const dueUtc = dueDate ? new Date(dueDate).toISOString() : null;

  // クエリを作成して実行
  const { error } = await supabase
    .from('personal_todo_list')
    .insert({
      title,
      notes,
      due_date: dueUtc
    });
  
  if (error) {
    throw error;
  }

  // キャッシュを破棄して一覧を更新
  revalidatePath('/');
}