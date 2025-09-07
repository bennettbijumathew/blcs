"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Auth } from "aws-amplify"

export default function CallbackPage() {
  const router = useRouter();

  useEffect(() => {
    async function redirectByRole() {
      try {
        const user = await Auth.currentAuthenticatedUser();
        const groups: string[] = user.signInUserSession.idToken.payload["cognito:groups"] || [];

        if (groups.includes("student")) {
          router.replace("/student");
        } else if (groups.includes("admin")) {
          router.replace("/admin");
        } else if (groups.includes("teacher")) {
          router.replace("/teacher");
        } else if (groups.includes("guardian")) {
          router.replace("/guardian");
        } else {
          router.replace("/");
        }
      } catch (err) {
        console.error("Error fetching user:", err);
        router.replace("/login"); 
      }
    }

    redirectByRole();
  }, [router]);

  return <p>Redirecting...</p>;
}
