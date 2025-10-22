import PageHeader from "@/components/teacher/page/header";
import { ChevronLeftIcon, PencilSquareIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import Form from 'next/form'
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

interface PageProps {
    searchParams?: { [key: string]: string | string[] | undefined };
}

const apiLink = process.env.EXPRESS_JS_API_LINK || "";

// This function gets the details of the class
async function getClassDetails(classId: string) {
  const response = await fetch(`${apiLink}/class/${classId}/about`, {"cache": "no-store"})

  const data = await response.json()

  return {
    // This formats the data to be array of strings rather than an array of objects.
    aboutInfo: data[0].aboutInfo.map((item: string) => item),
    ID: data[0].id,
    METADATA: data[0].METADATA,
    title: data[0].title,
  }
}

// This function edits the about info class on submission
async function editAboutInfo(formData: FormData) {
    "use server"

    // Gets the class details from the stored cookie.
    const cookieStore = await cookies();
    const classId = cookieStore.get('currentClassId')?.value || '';

    // Formatting the data into one that is used to edit the about info
    const data = {
        aboutInfo: formData.get("aboutInfo") || "",
    };

    // Updates the class' about info using the user's credentials to validate operation
    const response = await fetch(`${apiLink}/class/${classId}/updateAbout`, {
        method: "PUT",
        headers: {
            Authorization: `Bearer ${cookieStore.get("cognitoIdToken")?.value}`,
            ContentType: "application/json"
        },
        body: JSON.stringify(data),
        credentials: "include"
    });

    // If the announcement has been posted, head to the announcements list
    if (await response.status == 201 || await response.status == 303) {
        redirect(`/teacher/class/about`);
    }

    else {
        const newError = await response.json()
        redirect(`/teacher/class/about/edit?error=${encodeURIComponent(newError.message)}`);
    }
}

export default async function EditClassAboutPage(props: PageProps) {    
    // Gets the class id from the cookies
    const cookieStore = await cookies()
    const classId = cookieStore.get('currentClassId')?.value || ''

    // Gets the class details using the class ID
    const detail = await getClassDetails(classId)

    // Read error from searchParams
    const error = (await props.searchParams)?.error;

    // Formats the class's about info to match the <textarea> element. 
    const formatContent = (content: string[]) => {
        let formattedString = ""

        // Loops through each sentence in the content array
        for (let i = 0; i < content.length; i++) {
            if (content[i] == "") {
                formattedString += "\n"
            }
            else {
                formattedString += content[i]
                
                // Adds a new line until the last sentence
                if (i <= content.length) {
                    formattedString += "\n"
                }
            }
        }

        return formattedString.trim()
    }

    const classAboutInfo = formatContent(detail.aboutInfo)

    return (
        <Form 
            className="flex flex-col flex-1 gap-y-3 sm:gap-y-4 lg:gap-y-5"
            action={editAboutInfo}
        >
            <PageHeader title={`Edit the About Page of '${detail.title}'`}>
                <Link
                    href="/teacher/class/about"
                    className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                    <ChevronLeftIcon className="w-4 h-4" />
                    Back to Class
                </Link>
            </PageHeader>

            <div className="flex-1 space-y-6 border border-gray-400 rounded-lg p-6 bg-white">
                {/* Content Section */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">About Info Content</label>
                    <textarea
                        name="aboutInfo"
                        defaultValue={classAboutInfo}
                        minLength={1}
                        maxLength={350}
                        placeholder={`Enter content about '${detail.title}'`}
                        className="w-full min-h-[300px] p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                        required
                    />
                </div>

               
                {
                    error != undefined
                    ?
                        <div className="w-full bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded">
                            <strong className="block font-medium">Error</strong>
                            <p className="text-sm mt-1">{error}</p>
                        </div>
                    :
                    null
                }
            </div>


            {/* Submit/Cancel Buttons */}
            <div className="flex justify-center gap-4">
                {
                    error == undefined
                    ?
                    <>
                        <button
                            className="flex items-center gap-2 px-6 py-2 bg-green-700 text-white rounded-md hover:bg-green-600 transition-colors cursor-pointer"
                            type="submit"
                        >   
                            <PencilSquareIcon className="size-5" />
                            Edit
                        </button>

                        <Link
                            href="/teacher/class/"
                            className="flex items-center gap-2 px-6 py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50 transition-colors"
                        >
                            <XMarkIcon className="size-5" />
                            Cancel
                        </Link>
                    </>
                    :
                    <>
                        <Link
                            href={`/teacher/class/about`}
                            className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
                        >
                            <ChevronLeftIcon className="w-4 h-4" />
                            Back to Class
                        </Link>
                    </>
                }
            </div>
        </Form>
    )
}