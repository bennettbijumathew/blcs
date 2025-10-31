import { redirect, RedirectType } from "next/navigation";

// This page redirects the user to the teacher's homepage
export default function RedirectToHomepage() {
  redirect('/student/classes/about', RedirectType.replace)
}