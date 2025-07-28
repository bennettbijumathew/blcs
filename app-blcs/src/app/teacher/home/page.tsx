import { redirect, RedirectType } from "next/navigation";

// This page redirects the user to the student's homepage
export default function Homepage() {
    redirect('/teacher/home/messages', RedirectType.replace)
}