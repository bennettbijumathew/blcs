import PageHeader from "@/components/teacher/page/header";
import { ChevronLeftIcon, TrashIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import Form from 'next/form'
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

interface PageProps {
    params: Promise<{ announcementid: string }>
    searchParams?: { [key: string]: string | string[] | undefined };
}

const apiLink = process.env.EXPRESS_JS_API_LINK || "";

async function deleteAnnouncement(formData: FormData) {
    "use server"

    // Gets the class details from the stored cookie.
    const cookieStore = await cookies();
    const classId = cookieStore.get('currentClassId')?.value || '';

    const data = {
        "announcementId": formData.get("announcementId")
    }
    
    // Posts the new announcement with user's credentials and formatted data.
    const response = await fetch(`${apiLink}/teacher/classes/${classId}/deleteAnnouncement`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${cookieStore.get("cognitoIdToken")?.value}`,
            ContentType: "application/json"
        },
        body: JSON.stringify(data),
        credentials: "include"
    });

    // If the announcement has been deleted, head to the announcements list
    if (await response.status == 201) {
        redirect("/teacher/class/announcements");
    }
    else {
        const newError = await response.json()
        redirect(`/teacher/class/announcements/${data.announcementId}/delete?error=${encodeURIComponent(newError.message)}`);
    }
}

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
        console.error(error);
        return null
    }
}

export default async function CreateAnnoucementPage(props: PageProps) {
    const announcementId = (await props.params).announcementid
    
    // Gets the class id from the cookies
    const cookieStore = await cookies()
    const classId = cookieStore.get('currentClassId')?.value || ''
    
    const announcement = await getAnnouncementData(classId, announcementId)
    // read error from searchParams
    const error = (await props.searchParams)?.error;

    // Error state
    if (!announcement) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center space-y-6 border border-gray-400 rounded-lg p-6 bg-white">
                <h1 className="text-2xl font-bold text-gray-800 mb-2">Announcement Not Found</h1>
                <p>Please head back to the Announcements page.</p>
                <Link
                    href={`/teacher/class/announcements`}
                    className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                    <ChevronLeftIcon className="w-4 h-4" />
                    Back to Announcements
                </Link>

            </div>
        )
    }

    return (
        <Form 
            className="flex flex-col flex-1 gap-y-3 sm:gap-y-4 lg:gap-y-5"
            action={deleteAnnouncement}
        > 
            <PageHeader title="Delete an Announcement">
                <Link
                    href={`/teacher/class/announcements/${announcementId}`}
                    className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                    <ChevronLeftIcon className="w-4 h-4" />
                    Back to Announcement
                </Link>
            </PageHeader>

            <div className="flex-1 flex flex-col items-center justify-center space-y-6 border border-gray-400 rounded-lg p-6 bg-white">
                <h1 className="text-2xl font-bold text-gray-800 mb-2">You are going to delete &quot;{announcement.title}&quot;</h1>
                <p>This announcement can not be recovered on deletion of this announcement.</p>

                {
                    error == undefined
                    ?
                    <div className="flex justify-center gap-4">
                        <Link
                            className="flex items-center gap-2 px-6 py-2 rounded-md border border-gray-300 hover:bg-gray-50 transition-colors cursor-pointer"
                            href="/teacher/class/announcements"
                        >   
                            <XMarkIcon className="size-5"/>
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            className="flex items-center gap-2 px-6 py-2 border border-red-300 bg-red-200 text-black rounded-md hover:bg-red-300 transition-colors cursor-pointer"
                        >
                            <TrashIcon className="size-5"/>
                            Delete
                        </button>
                    </div>
                    :
                    <>
                        <div className="w-full max-w-2xl bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded">
                            <strong className="block font-medium">Error</strong>
                            <p className="text-sm mt-1">{error}</p>
                        </div>

                        <Link
                            href={`/teacher/class/announcements`}
                            className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
                        >
                            <ChevronLeftIcon className="w-4 h-4" />
                            Back to Announcements
                        </Link>
                    </>
                }
                <input name="announcementId" defaultValue={announcementId} hidden aria-hidden/>
            </div>
        </Form>
    )
}