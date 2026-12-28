import { redirect } from "next/navigation";
export default function SubmitEvent() {
  redirect("/contact?role=organizer");
}
