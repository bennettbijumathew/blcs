import PageHeader from "@/components/teacher/page/header";
import { ChevronLeftIcon, PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import Form from 'next/form'


export default function CreateAnnoucementPage() {
    const types = ["Important", "Tasks", "Assignments", "Notices"]
    
    async function postAnnouncement(formData: FormData) {
        'use server'
    
        console.log(formData)
    }

    return (
        <Form 
            className="flex flex-col flex-1 gap-y-3 sm:gap-y-4 lg:gap-y-5"
            action={postAnnouncement}
        >
            <PageHeader title="Create New Announcement">
                <Link
                    href="/teacher/class/announcements"
                    className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                    <ChevronLeftIcon className="w-4 h-4" />
                    Back to Announcements
                </Link>
            </PageHeader>

            <div className="flex-1 space-y-6 border border-gray-300 rounded-lg p-6 bg-white">
                {/* Title Section */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Announcement Title</label>
                    <input
                        name="title"
                        type="text"
                        //   value={editingContent.title}
                        //   onChange={(e) => setEditingContent({ ...editingContent, title: e.target.value })}
                        placeholder="Enter announcement title (e.g., Welcome to the Class!)"
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                </div>


                {/* Content Section */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Announcement Content</label>
                    <textarea
                        name="content"

                    //   value={editingContent.aboutSection}
                    //   onChange={(e) => setEditingContent({ ...editingContent, aboutSection: e.target.value })}
                        placeholder="Enter content about the announcement"
                        className="w-full min-h-[150px] p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Announcement Type</label>
                    <select 
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        name="type"
                    >
                        {
                            types.map((item, index) => (
                                <option key={index}> {item} </option>
                            ))
                        }
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Announcement Priority</label>
                    <div className="flex gap-x-2 items-center">
                        <input
                            name="priority"
                            type="checkbox"
                            className="size-5"
                        />
                        
                        <p>Is it important?</p>
                    </div>
                </div>
            </div>

            {/* Submit/Cancel Buttons */}
            <div className="flex justify-center gap-4 mt-6">
                <button
                    className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                    type="submit"
                >   
                    <PlusIcon className="size-5" />
                    Post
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