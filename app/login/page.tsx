import login from "@/actions/login";

export default function Page() {
  return (
    <form action={login}>
      <input name="email" type="email" />
      <input name="password" type="password" />
      <button type="submit">submit</button>
    </form>
  )
}