import { redirect, RedirectType } from 'next/navigation';

export default function StudentSettings() {
  redirect('/student/settings/en', RedirectType.replace)
}