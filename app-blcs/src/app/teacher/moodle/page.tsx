import Image from "next/image";
import MoodleLogo from "../../../../../public/moodle-logo.png"

// This is the school website component for the school homepage.
// This component will be placed in the homepage layout once the user accesses the page link.
export default function HomeSchoolView() {
    return (
        <>
            
            <div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
                <h1 className="font-bold text-lg"> 
                    Moodle Website
                </h1>
            </div>

            <div className="border border-gray-400 rounded-md flex-1 p-4 items-center justify-center align-middle flex flex-col">
                <Image
                    src={MoodleLogo}
                    alt="Moodle Logo"
                    className="size-24 mb-2"
                />

                <h1 className="font-semibold text-lg w-50 text-center mb-8"> Moodle </h1>

                <p> You are about to leave the website </p>
                <a href="https://blcsmelb.org/">
                    <div className="p-1 px-2 mt-2 border border-gray-500 rounded-lg hover:bg-gray-100 select-none">
                        <p> Go to Moodle </p>
                    </div>
                </a>
            </div>

        </>
    )
}