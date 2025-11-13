import logout from "@/actions/logout";

export default function Page() {
  return (
    <form action={logout}>
      <button type="submit">logout</button>
    </form>
  )
}