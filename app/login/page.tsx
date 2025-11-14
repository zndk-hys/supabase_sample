'use client';

import login from "@/actions/login";
import { useActionState } from "react";

export default function Page() {
  const [status, formAction] = useActionState(login, {});
  return (
    <form action={formAction}>
      <input name="email" defaultValue={status.fields?.email ? status.fields.email : ''} />
      {status?.fieldErrors?.email && status.fieldErrors.email}
      <br />
      <input name="password" type="password" />
      {status?.fieldErrors?.password && status.fieldErrors.password}
      <br />
      <button type="submit">submit</button><br />
      {status?.formError && status.formError}
    </form>
  );
}