
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import ProfileClient from "./ProfileClient";

const apiLink = process.env.EXPRESS_JS_API_LINK || "";

async function getProfileData() {
  const cookieStore = await cookies();
  const token = cookieStore.get("cognitoIdToken")?.value;

  if (!token) redirect("/login?error=missingToken");

  const res = await fetch(`${apiLink}/student`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: "Unknown error" }));
    redirect(`/login?error=${encodeURIComponent(err.message)}`);
  }

  return res.json();
}

export default async function ProfilePage() {
  const data = await getProfileData();
  return <ProfileClient data={data} />;
}
