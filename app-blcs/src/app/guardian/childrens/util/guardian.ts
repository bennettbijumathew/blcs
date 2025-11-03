import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? ""

export async function getChildrenForGuardian() {
  const store = await cookies();
  const token = store.get("cognitoIdToken")?.value;
  const selectedChildCookie = store.get("selectedChildId")?.value;

  if (!token) {
    redirect("/login")
  }

  const response = await fetch(`${apiLink}/guardian/change-child`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch children");
  }

  const children = await response.json();
  return {
    children,
    initialCurrentChildId: selectedChildCookie || null,
  };
}
