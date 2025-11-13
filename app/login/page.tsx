import login from "@/actions/login";

export default function Page() {
  return (
    <form action={login}>
      <input name="email" />
      <input name="password" />
      <button type="submit">submit</button>
    </form>
  )
}