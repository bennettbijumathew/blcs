"use client";

import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Auth } from "aws-amplify";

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
    
        const user = await Auth.currentAuthenticatedUser();

        const groups: string[] = user.signInUserSession.idToken.payload["cognito:groups"] || [];
        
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
