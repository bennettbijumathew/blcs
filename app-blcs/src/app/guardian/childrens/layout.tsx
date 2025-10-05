"use client";
import { usePathname } from "next/navigation";
import Sidebar from "@/components/guardian/common/sidebar"

interface ChildLayoutProps {
    children: React.ReactNode 
}

export default function GuardianChildLayout({ children }: ChildLayoutProps) {
    const pathname = usePathname();
    if (pathname === "/guardian/childrens") {
        return <>{children}</>;
    }
    return (
        <div className="flex flex-col sm:flex-row flex-1 overflow-hidden p-6 gap-x-6">
            <Sidebar/>
            
            {children}
        </div>
    )
}
