"use client";

import { withAuthenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";
import { Amplify, } from "aws-amplify";
function LoginPage() {
  return <h1 className="text-2xl font-bold">You are logged in 🎉</h1>;
}

async function signIn(username: string, password: string) {
  try {
    const user = await Amplify.Auth.signIn(username, password);
  } catch (err) {
    console.error(err);
  }
}
export default withAuthenticator(LoginPage);
        