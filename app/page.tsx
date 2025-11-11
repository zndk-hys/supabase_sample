import addTodo from "@/actions/addTodo";
import { supabase } from "@/lib/supabase";

type Row = {
  id: number;
  title: string;
  notes: string;
  is_completed: boolean;
  due_date: string | null;
  created_at: string;
}

export default async function Home() {
  const {data, error} = await supabase
    .from('personal_todo_list')
    .select('*')
    .order('created_at', {ascending: false});

  if (error) {
    throw error;
  }

  const todolist = data as Row[];

  return (
    <>
      <form action={addTodo}>
        title: <input name="title" /><br />
        notes: <input name="notes" /><br />
        due_date: <input name="due_date" type="datetime-local" /><br />
        <button type="submit">submit</button>
      </form>
      <ul>
        {todolist.map(todo => (
          <li key={todo.id}>
            {todo.title}
          </li>
        ))}
      </ul>
    </>
  );
}
