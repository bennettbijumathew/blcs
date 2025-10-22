import { redirect, RedirectType } from "next/navigation";

// This page redirects the user to the teacher's homepage
export default function RedirectToHomepage() {
 	redirect('/teacher/class/about', RedirectType.replace)
}