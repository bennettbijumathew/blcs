import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import GuardianProfileClient from "./GuardianProfileClient";

const apiLink = process.env.EXPRESS_JS_API_LINK || "";

async function getGuardianProfileData() {
  const cookieStore = await cookies();
  const token = cookieStore.get("cognitoIdToken")?.value;

  if (!token) redirect("/login?error=missingToken");

  const res = await fetch(`${apiLink}/guardian/profile`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  return res.json();
}

export default async function TeacherProfilePage() {
  const data = await getGuardianProfileData();
  return <GuardianProfileClient data={data} />;
}
