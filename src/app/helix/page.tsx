import { redirect } from "next/navigation";

/** Legacy demo route — helix experience now lives on the homepage. */
export default function HelixRedirect() {
  redirect("/");
}
