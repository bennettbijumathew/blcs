import PageHeader from "@/components/teacher/page/header";
import { ChevronLeftIcon, PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import Form from 'next/form'
import { cookies } from "next/headers";
import dayjs from "dayjs";
import { redirect } from "next/navigation";

const apiLink = process.env.EXPRESS_JS_API_LINK || "";

async function postZoomRecording(formData: FormData) {
    "use server"

    // Gets the class details from the stored cookie.
    const cookieStore = await cookies();
    const classId = cookieStore.get('currentClassId')?.value || '';

    // Formatting the data into one that is used to create the zoom recording
    const data = {
        title: formData.get("title") || "",
        startDate: formData.get("startDate") || "",
        endDate: formData.get("endDate") || "",
        recordingLink: formData.get("recordingLink") || "",
        description: formData.get("description") || "",
        recurring: formData.get("recurring") || "",
    };

    // Posts the new zoom recording using the formatted data
    const response = await fetch(`${apiLink}/teacher/classes/${classId}/zoom/recording`, {
        method: "POST",
        body: JSON.stringify(data),
    });

    // If the zoom recording has been posted, head to the zoom list
    if (await response.status == 201) {
        redirect("/teacher/class/zoom?tab=recordings");
    }
}

export default function AddZoomRecordingPage() {
    const recurringValues: string[] = ["One-time", "Bi-Weekly", "Weekly"]

    return (
        <Form 
            className="flex flex-col flex-1 gap-y-3 sm:gap-y-4 lg:gap-y-5"
            action={postZoomRecording}
        >
            <PageHeader title="Create a Zoom Recording">
                <Link
                    href="/teacher/class/zoom"
                    className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                    <ChevronLeftIcon className="w-4 h-4" />
                    Back to Zoom
                </Link>
            </PageHeader>

            <div className="flex-1 space-y-6 border border-gray-400 rounded-lg p-6 bg-white">
                {/* Title Section */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                    <input
                        name="title"
                        type="text"
                        minLength={1}
                        maxLength={80}
                        placeholder="Enter title (e.g., Lecture One!)"
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        required
                    />
                </div>

                {/* Start Date Section */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                    
                    <input
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                        type="datetime-local"
                        name="startDate"
                        min={dayjs().format("YYYY-MM-DDTHH:mm")}
                    />
                </div>

                {/* End Date Section */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>

                    <input
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                        type="datetime-local"
                        name="endDate"
                        min={dayjs().format("YYYY-MM-DDTHH:mm")}
                    />
                </div>
                
                {/* Zoom Link Section */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Zoom Recording Link</label>
                    <input
                        name="recordingLink"
                        type="text"
                        minLength={1}
                        maxLength={150}
                        placeholder="Enter title (e.g., Lecture One!)"
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        required
                    />
                </div>

                {/* Description Section */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                        name="description"
                        minLength={1}
                        maxLength={350}
                        placeholder="Enter content about the recorded session"
                        className="w-full min-h-[150px] p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                        required
                    />
                </div>
            

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Occurence of the Recorded Session</label>
                    <select
                        name="recurring"
                        defaultValue={"Bi-Weekly"}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                        {recurringValues.map((item, index) => (
                            <option key={index} value={item.toLowerCase()}>{item}</option>
                        ))}
                    </select>
                </div>

            </div>

            {/* Submit/Cancel Buttons */}
            <div className="flex justify-center gap-4">
                <button
                    className="flex items-center gap-2 px-6 py-2 bg-green-700 text-white rounded-md hover:bg-green-600 transition-colors cursor-pointer"
                    type="submit"
                >   
                    <PlusIcon className="size-5" />
                    Post
                </button>

                <Link
                    href="/teacher/class/zoom?tab=recordings"
                    className="flex items-center gap-2 px-6 py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50 transition-colors"
                >
                    <XMarkIcon className="size-5" />
                    Cancel
                </Link>
            </div>
        </Form>
    )
}