"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { fetchAuthSession } from "aws-amplify/auth";

export default function CallbackPage() {
  const router = useRouter();

  useEffect(() => {
    async function redirectByRole() {
      try {
        const { tokens } = await fetchAuthSession();
        const groups = (tokens?.idToken?.payload["cognito:groups"] || []) as string[];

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
        console.error("Error fetching user session:", err);
        router.replace("/login");
      }
    }

    redirectByRole();
  }, [router]);

  return <p>Redirecting...</p>;
}
