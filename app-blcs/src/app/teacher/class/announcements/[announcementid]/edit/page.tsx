import PageHeader from "@/components/teacher/page/header";
import { ChevronLeftIcon, PencilSquareIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import Form from 'next/form'
import { cookies } from "next/headers";
import dayjs from "dayjs";
import { redirect } from "next/navigation";

interface PageProps {
    params: Promise<{ announcementid: string }>
    searchParams?: { [key: string]: string | string[] | undefined };
}

const apiLink = process.env.EXPRESS_JS_API_LINK || "";

// This function gets the single announcement
async function getAnnouncementData(classId: string, announcementId: string) {
    try {
        const response = await fetch(`${apiLink}/teacher/classes/${classId}/announcements/${announcementId}`)

        if (!response.ok) {
            return null
        }
        const data = await response.json()
        
        return {
            ...data,
            id: announcementId,
            content: data.content || ""
        }
    } catch (error) {
        console.error(error)
        return null
    }
}

async function editAnnouncement(formData: FormData) {
    "use server"

    // Gets the class details from the stored cookie.
    const cookieStore = await cookies();
    const classId = cookieStore.get('currentClassId')?.value || '';

    // Formatting the data into one that is used to create the announcement
    const data = {
        announcementId: formData.get("announcementId") || "",
        title: formData.get("title") || "",
        content: formData.get("content") || "",
        priority: formData.get("priority") == "on" ? "Important" : "",
        date: dayjs().unix(), 
    };

    // Updates the new announcement with user's credentials and formatted data.
    const response = await fetch(`${apiLink}/teacher/classes/${classId}/updateAnnouncement`, {
        method: "PUT",
        headers: {
            Authorization: `Bearer ${cookieStore.get("cognitoIdToken")?.value}`,
            ContentType: "application/json"
        },
        body: JSON.stringify(data),
        credentials: "include"
    });

    // If the announcement has been posted, head to the announcements list
    if (await response.status == 201) {
        redirect(`/teacher/class/announcements/${data.announcementId}`);
    }
}

export default async function CreateAnnoucementPage(props: PageProps) {    
    // Gets the class id from the cookies
    const cookieStore = await cookies()
    const classId = cookieStore.get('currentClassId')?.value || ''

    // Gets the announcement based on class ID and given ID from URL.
    const announcementId = (await props.params).announcementid
    const announcement = await getAnnouncementData(classId, announcementId)

    // Formats the announcement's content to match the <textarea> element. 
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

    const announcementContent = formatContent(announcement.content)

    return (
        <Form 
            className="flex flex-col flex-1 gap-y-3 sm:gap-y-4 lg:gap-y-5"
            action={editAnnouncement}
        >
            <PageHeader title="Edit Announcement">
                <Link
                    href="/teacher/class/announcements"
                    className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                    <ChevronLeftIcon className="w-4 h-4" />
                    Back to Announcements
                </Link>
            </PageHeader>

            <div className="flex-1 space-y-6 border border-gray-400 rounded-lg p-6 bg-white">
                {/* Title Section */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Announcement Title</label>
                    <input
                        name="title"
                        type="text"
                        defaultValue={announcement.title}
                        minLength={1}
                        maxLength={80}
                        placeholder="Enter announcement title (e.g., Welcome to the Class!)"
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        required
                    />
                </div>

                {/* Content Section */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Announcement Content</label>
                    <textarea
                        name="content"
                        defaultValue={announcementContent}
                        minLength={1}
                        maxLength={350}
                        placeholder="Enter content about the announcement"
                        className="w-full min-h-[150px] p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Announcement Priority</label>
                    <div className="flex gap-x-2 items-center">
                        <input
                            name="priority"
                            type="checkbox"
                            className="size-5"
                            defaultChecked={announcement.priority == "Important" ? true : false}
                        />
                        
                        <p>Flag as Important</p>
                    </div>
                </div>
            </div>

            <input name="announcementId" defaultValue={announcementId} hidden aria-hidden/>

            {/* Submit/Cancel Buttons */}
            <div className="flex justify-center gap-4">
                <button
                    className="flex items-center gap-2 px-6 py-2 bg-green-700 text-white rounded-md hover:bg-green-600 transition-colors cursor-pointer"
                    type="submit"
                >   
                    <PencilSquareIcon className="size-5" />
                    Edit
                </button>

                <Link
                    href="/teacher/class/announcements"
                    className="flex items-center gap-2 px-6 py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50 transition-colors"
                >
                    <XMarkIcon className="size-5" />
                    Cancel
                </Link>
            </div>
        </Form>
    )
}