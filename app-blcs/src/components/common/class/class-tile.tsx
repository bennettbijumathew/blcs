// "use client"

// import Link from "next/link";
// import React from "react";

// interface TileProps {
//     children: React.ReactNode
//     classId: string
//     href: string
// }

// // This components handles the identification of a class through the use of an id. 
// export default function ClassTile(props: TileProps) {
//     // Sets a cookie as the identifier for the current class.
//     const handleClassClick = (classId: string) => {
//         cookieStore.set('currentClassId', classId);
//     }

//     return (
//         <Link
//             key={props.classId}
//             href={props.href}
//             onNavigate={() => handleClassClick(props.classId)}
//         >
//             {props.children}
//         </Link>
//     )
// }

"use client"

import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import Cookies from "js-cookie";

interface TileProps {
    children: React.ReactNode
    classId: string
    href: string
    title: string
}

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? "";

// This components handles the identification of a class through the use of an id. 
export default function ClassTile(props: TileProps) {
    const router = useRouter();

    // Sets a cookie as the identifier for the current class and notifies the backend.
    const handleClassClick = async (e: React.MouseEvent<HTMLAnchorElement>, classId: string, href: string, title: string) => {
        e.preventDefault();

        // set cookie (client-side). adjust options (Secure, SameSite) as needed.
        Cookies.set('currentClassId', classId);  

        // optional: notify backend that class was opened (fire-and-wait)
        // try {
            // if (apiLink) {
                await fetch(`${apiLink}/class/sync/details`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        classId: classId,
                        classTitle: title
                    }),
                });
            // }
        // } catch (err) {
            // console.error("notify class open failed", err);
        // }

        // navigate to destination
        router.push(href);
    }

    return (
        <Link
            key={props.classId}
            href={props.href}
            onClick={(e) => handleClassClick(e as React.MouseEvent<HTMLAnchorElement>, props.classId, props.href, props.title)}
        >
            {props.children}
        </Link>
    )
}