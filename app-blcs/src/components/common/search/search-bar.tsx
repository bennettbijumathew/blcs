"use client"

import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

// Interfaces that is used to add a placeholder and custom styling to the search bar
interface SearchBarProps {
    placeholder: string
    customStyle?: string
};

export default function SearchBar(props: SearchBarProps) {
    const searchParams = useSearchParams();
    const pathName = usePathname();
    const { replace } = useRouter();
    
    // This functions handles the search functionlity. 
    // It minimises calls to the server via debouncing to ensure that calls are only done once the user has finished typing. 
    const handleSearch = useDebouncedCallback((term: string) => {
        const params = new URLSearchParams(searchParams);

        // Sets the query to the search term.
        if (term != null) {
            params.set("query", term);
        }

        // There is no query for the user.
        else {
            params.delete("query");
        }

        // Replaces the users' url with the current page and the searched item
        replace(`${pathName}?${params.toString()}`);
    }, 100);   

    return (
        <div className={`content-center relative max-w-full ${props.customStyle}`}>
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 size-4" />

            <input
                type="text"
                placeholder={props.placeholder}
                className="pl-10 pr-2 py-2 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
                onChange={(e) => {handleSearch(e.target.value)}}
                defaultValue={searchParams.get("query")?.toString()}
            />
        </div>
    );
};