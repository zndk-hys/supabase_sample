import addTodo from "@/actions/addTodo";
import { TodoRow } from "@/components/TodoRow";
import { createSupabaseClientReadonly } from "@/lib/supabaseServer";
import { Row } from "@/types/Row";

export default async function Home() {
  const supabase = await createSupabaseClientReadonly();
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
            <TodoRow todo={todo} />
          </li>
        ))}
      </ul>
    </>
  );
}
