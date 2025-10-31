import { redirect, RedirectType } from "next/navigation";

export default function TeacherHomePage() {
    redirect('/teacher/home/school', RedirectType.replace)
}