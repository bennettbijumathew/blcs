import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import TeacherProfileClient from "./TeacherProfileClient";

const apiLink = process.env.EXPRESS_JS_API_LINK || "";

async function getTeacherProfileData() {
  const cookieStore = await cookies();
  const token = cookieStore.get("cognitoIdToken")?.value;

  if (!token) redirect("/login?error=missingToken");

  const res = await fetch(`${apiLink}/teacher`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });


  return res.json();
}

export default async function TeacherProfilePage() {
  const data = await getTeacherProfileData();
  return <TeacherProfileClient data={data} />;
}
