"use client"

import Link from "next/link";
import React from "react";

interface TileProps {
    children: React.ReactNode
    classId: string
    href: string
}

// This components handles the identification of a class through the use of an id. 
export default function ClassTile(props: TileProps) {
    // Sets a cookie as the identifier for the current class.
    const handleClassClick = (classId: string) => {
        cookieStore.set('currentClassId', classId);
    }

    return (
        <Link
            key={props.classId}
            href={props.href}
            onNavigate={() => handleClassClick(props.classId)}
        >
            {props.children}
        </Link>
    )
}