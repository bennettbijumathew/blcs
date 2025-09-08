"use client";

import "../../app/cognito-login/aws-login-config";
import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchAuthSession } from "aws-amplify/auth";


interface RoleGuardProps {
  allowedGroups: string[];
  children: ReactNode;
}

export default function RoleGuard({ allowedGroups, children }: RoleGuardProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkRole() {
      try {
    
        const { tokens } = await fetchAuthSession();
        const groups = (tokens?.idToken?.payload["cognito:groups"] || []) as string[];
        
        const hasAccess = groups.some((group) => allowedGroups.includes(group));

        if (!hasAccess) {
          router.replace("/"); // change to something that displays message or sends to a certain page
        } else {
          setLoading(false);
        }
      } catch (err) {
        console.error("Not authenticated:", err);
        
        router.replace("/login"); //Change this to login page link of cognito
      }
    }

    checkRole();
  }, [router, allowedGroups]);

 
  if (loading) {
    return <p>Checking access...</p>;
  }

  return <>{children}</>;
}
