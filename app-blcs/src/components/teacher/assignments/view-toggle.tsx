"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation";

// Interfaces and types that are used throughout the code
type ViewMode = "type" | "date"

interface ViewToggleProps {
	currentView: ViewMode;
}


export default function ViewToggle(props: ViewToggleProps) {
    const searchParams = useSearchParams();
    const pathName = usePathname();
    const { push } = useRouter();
    
    // This function handles the view functionality. 
    // This is achieved by setting a search parameter to the specific view mode. 
    const handleViewChange = ((view: ViewMode) => {
        const params = new URLSearchParams(searchParams);

        if (view == "date") {
            params.set("view", "date");
        }

        else if (view == "type") {
            params.set("view", "type");
        }

        // Pushes the users' url with the current page with the current view mode. 
        push(`${pathName}?${params.toString()}`);
    })

    return (
        <div className="flex flex-row cursor-pointer select-none w-75">
            <a
                onClick={() => handleViewChange("date")}
                className={`
                    h-full flex items-center justify-center flex-1 py-1 border-1 border-r-0 last:border-r-1 border-gray-300 divide-x-0 first:rounded-l-md last:rounded-r-md transition-colors
                    ${props.currentView === "date" ? 'bg-emerald-700 text-white' : 'hover:bg-gray-100 text-black'}
                    `}
            >
                Show by Date
            </a>

            <a
                onClick={() => handleViewChange("type")}
                className={`
                    h-full flex items-center justify-center flex-1 py-1 border-1 border-r-0 last:border-r-1 border-gray-300 divide-x-0 first:rounded-l-md last:rounded-r-md transition-colors
                    ${props.currentView === "type" ? 'bg-emerald-700 text-white' : 'hover:bg-gray-100 text-black'}
                `}
            >
                Show by Type
            </a>
        </div>
    );
};