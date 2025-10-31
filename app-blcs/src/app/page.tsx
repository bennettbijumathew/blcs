import { redirect, RedirectType } from "next/navigation";

export default function TeacherHomePage() {
    redirect('/home', RedirectType.replace)
}