export type Row = {
  id: number;
  title: string;
  notes: string;
  is_completed: boolean;
  due_date: string | null;
  created_at: string;
}