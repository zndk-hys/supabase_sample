'use client'

import { toggleDone } from "@/actions/toggleDone";
import { Row } from "@/types/Row";
import { ChangeEventHandler, useState } from "react";

type Props = {
  todo: Row;
}

export function TodoRow({todo}: Props) {
  const [isPending, setIsPending] = useState(false);
  const onChange: ChangeEventHandler<HTMLInputElement> = (e) => {
    setIsPending(true);
    (async () => {
      await toggleDone(todo.id, e.currentTarget.checked);
      setIsPending(false);
    })();
  };

  return (
    <div>
      <input type="checkbox" defaultChecked={todo.is_completed} onChange={onChange} disabled={isPending}/> {todo.title} {isPending && '更新中...'}
    </div>
  )
}