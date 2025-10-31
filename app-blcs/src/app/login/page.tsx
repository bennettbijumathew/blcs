"use client";

import { withAuthenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";
import {  useEffect } from "react";
import { useRouter } from "next/navigation";
import { fetchAuthSession } from "aws-amplify/auth";
import "../../app/cognito-login/aws-login-config";

function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    async function redirect() {
      try {
        const { tokens } = await fetchAuthSession();
        const token = tokens?.idToken?.toString();
        if (!token) throw new Error("No Token Found");
       
        await fetch("http://localhost:3000/session/getToken", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: "include"
        });

        const moodleResponse = await fetch("http://localhost:3000/session/getMoodleId", {
        // await fetch("http://localhost:3000/session/getMoodleId", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: "include"
        });

        const moodleResult = await moodleResponse.json()

        const groups = (tokens?.idToken?.payload["cognito:groups"] || []) as string[];
        if (groups.includes("student")) {
          if (moodleResult.ok == undefined) {
            router.replace("/login/moodle-auth");
          }

          else {
            router.replace("/student");
          }
        } 
        else if (groups.includes("admin")) {
          router.replace("/login/moodle-auth");
          router.replace("/admin");
        } 
        else if (groups.includes("teacher")) {
          if (moodleResult.ok == undefined) {
            router.replace("/login/moodle-auth");
          }
          
          else {
            router.replace("/teacher");
          }
        } 
        else if (groups.includes("guardian")) {
          router.replace("/guardian");
        } 
        else {
          router.replace("/");
        }
      } catch (err) {
        console.error("Error fetching user session:", err);
        router.replace("/home");
      }
    }

    redirect();
  }, [router]);
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}

export default withAuthenticator(LoginPage, { hideSignUp: true });
        