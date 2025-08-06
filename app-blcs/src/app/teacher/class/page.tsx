"use client"

import React, { useState, useRef } from "react"
import PageHeader from "@/components/teacher/page/page-header"
import { PencilIcon, TrashIcon, CheckIcon, XMarkIcon, ArrowUpTrayIcon, PhotoIcon } from "@heroicons/react/24/outline"
import Image from "next/image"

interface AboutContent {
  title: string
  aboutSection: string
  teachingTeamSection: string
  image?: string
}

// Default content (original post)
const defaultContent: AboutContent = {
  title: "Language Basics",
  aboutSection: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel augue et eros ultrices egestas. Praesent viverra velit vitae ex luctus accumsan. Aenean justo libero, bibendum sit amet nunc et, ornare pulvinar mauris.

Cras a varius lectus. Praesent et velit sed mauris malesuada commodo. Maecenas pellentesque quam vitae ex scelerisque aliquet.`,
  teachingTeamSection: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel augue et eros ultrices egestas. Praesent viverra velit vitae ex luctus accumsan. Aenean justo libero, bibendum sit amet nunc et, ornare pulvinar mauris.

Cras a varius lectus. Praesent et velit sed mauris malesuada commodo. Maecenas pellentesque quam vitae ex scelerisque aliquet.`,
}

export default function TeacherResourcesPage() {
  const [isEditing, setIsEditing] = useState(false)
  const [content, setContent] = useState<AboutContent>(defaultContent)
  const [editingContent, setEditingContent] = useState<AboutContent>(defaultContent)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleEdit = () => {
    setEditingContent({ ...content })
    setIsEditing(true)
  }

  const handleSubmit = () => {
    setContent({ ...editingContent })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditingContent({ ...content })
  }

  const handleDelete = () => {
    setContent({
      title: "",
      aboutSection: "",
      teachingTeamSection: "",
      image: undefined,
    })
    setIsEditing(false)
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        setEditingContent({ ...editingContent, image: result })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveImage = () => {
    setEditingContent({ ...editingContent, image: undefined })
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  // Check if we have any content (FOr now it would be the language basics stuff)
  const hasContent = content && (content.title || content.aboutSection || content.teachingTeamSection)

  // Editing State
  if (isEditing) {
    return (
      <div className="flex flex-1 flex-col gap-3 sm:gap-4 lg:gap-5">
        <PageHeader title={editingContent.title || "Edit Title"} />

        <main className="flex flex-col flex-1">
          <div className="border border-gray-300 rounded-lg p-6 bg-white">
            <div className="space-y-6">
              {/* Title Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Course Title</label>
                <input
                  type="text"
                  value={editingContent.title}
                  onChange={(e) => setEditingContent({ ...editingContent, title: e.target.value })}
                  placeholder="Enter course title (e.g., COS30017 - LANGUAGE BASICS)"
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              {/* Image Upload Section */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Class Image</label>
                <div className="space-y-4">
                  {editingContent.image ? (
                    <div className="relative">
                      {/* Use next/image for optimization */}
                      <Image
                        src={editingContent.image}
                        alt="Class image"
                        width={400}
                        height={300}
                        className="w-full h-auto max-h-48 object-cover rounded-lg border border-gray-300"
                      />
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-md hover:bg-red-700 transition-colors"
                      >
                        <XMarkIcon className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <PhotoIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500 mb-4">Upload an image for your class</p>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="flex items-center gap-2 mx-auto px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                      >
                        <ArrowUpTrayIcon className="h-4 w-4" />
                        Choose Image
                      </button>
                    </div>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  {editingContent.image && (
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                    >
                      <ArrowUpTrayIcon className="h-4 w-4" />
                      Change Image
                    </button>
                  )}
                </div>
              </div>

              {/* About Section */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">About Section</label>
                <textarea
                  value={editingContent.aboutSection}
                  onChange={(e) => setEditingContent({ ...editingContent, aboutSection: e.target.value })}
                  placeholder="Write about the class content, objectives, and description..."
                  className="w-full min-h-[150px] p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Teaching Team Section */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Teaching Team Section</label>
                <textarea
                  value={editingContent.teachingTeamSection}
                  onChange={(e) => setEditingContent({ ...editingContent, teachingTeamSection: e.target.value })}
                  placeholder="Write about the teaching team, instructors, and their background..."
                  className="w-full min-h-[150px] p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                />
              </div>
            </div>
          </div>

          {/* Submit/Cancel Buttons */}
          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              <CheckIcon className="h-4 w-4" />
              Submit
            </button>
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-6 py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50 transition-colors"
            >
              <XMarkIcon className="h-4 w-4" />
              Cancel
            </button>
          </div>
        </main>
      </div>
    )
  }

  // Empty State
  if (!hasContent) {
    return (
      <div className="flex flex-1 flex-col gap-3 sm:gap-4 lg:gap-5">
        <PageHeader title="Write Title" />

        <main className="flex flex-col flex-1">
          {/* Content Area */}
          <div className="border border-gray-300 rounded-lg p-8 bg-white">
            <div className="flex items-center justify-center h-full min-h-[400px]">
              <p className="text-xl font-semibold text-gray-600">Please Write An About Page Content!</p>
            </div>
          </div>

          {/* Edit Button */}
          <div className="flex justify-center mt-6">
            <button
              onClick={handleEdit}
              className="flex items-center gap-2 px-6 py-2 bg-transparent text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              <PencilIcon className="h-4 w-4" />
              Edit
            </button>
          </div>
        </main>
      </div>
    )
  }

  // View State with Content
  return (
    <div className="flex flex-1 flex-col gap-3 sm:gap-4 lg:gap-5">
      <PageHeader title={content.title} />

      <main className="flex flex-col flex-1">
        {/* Content Area */}
        <div className="border border-gray-300 rounded-lg bg-white">
          <div className="flex">
            {/* Left Content */}
            <div className="flex-1 p-6 space-y-6">
              {content.aboutSection && (
                <div>
                  <h3 className="text-md font-bold text-black pb-2">About The Class:</h3>
                  <div className="text-gray-700 whitespace-pre-wrap">{content.aboutSection}</div>
                </div>
              )}

              {content.teachingTeamSection && (
                <div>
                  <h3 className="text-md font-bold text-black pb-2">Teaching Team</h3>
                  <div className="text-gray-700 whitespace-pre-wrap">{content.teachingTeamSection}</div>
                </div>
              )}
            </div>

            {/* Right Content - Image or Bengali Text */}
            <div className="w-80 flex items-start justify-center pt-6 pr-6">
              {content.image ? (
                <div className="w-full">
                  {/* Use next/image for optimized image rendering */}
                  <Image
                    src={content.image}
                    alt="Class image"
                    width={400}
                    height={300}
                    className="w-full h-auto max-h-96 object-cover rounded-lg border border-gray-300"
                  />
                </div>
              ) : (
                <div className="text-gray-400 leading-tight" style={{ fontSize: "14px", fontFamily: "serif" }}>
                  <div className="mb-2">
                    {"বাংলা ভাষা বিশ্বের সপ্তম বৃহত্তম ভাষা এবং"}
                    <br />
                    {"দক্ষিণ এশিয়ার দ্বিতীয় বৃহত্তম ভাষা। এটি"}
                    <br />
                    {"বাংলাদেশের রাষ্ট্রভাষা এবং ভারতের পশ্চিমবঙ্গ,"}
                    <br />
                    {"ত্রিপুরা ও আসামের সরকারি ভাষা।"}
                  </div>

                  <div className="mb-2">
                    <span className="text-red-500 font-bold text-lg">বাংলা</span>
                  </div>

                  <div className="mb-2">
                    {"বাংলা সাহিত্য অত্যন্ত সমৃদ্ধ। রবীন্দ্রনাথ"}
                    <br />
                    {"ঠাকুর, কাজী নজরুল ইসলাম, জীবনানন্দ দাশ"}
                    <br />
                    {"প্রমুখ কবি-সাহিত্যিকদের অবদানে বাংলা"}
                    <br />
                    {"সাহিত্য বিশ্বমানের।"}
                  </div>

                  <div className="mb-2">
                    <span className="text-red-500 font-bold">বাংলা!</span>{" "}
                    <span className="text-red-500 font-bold">বাংলা ভাষা!</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Edit/Delete Buttons */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={handleEdit}
            className="flex items-center gap-2 px-6 py-2 bg-transparent text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            <PencilIcon className="h-4 w-4" />
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="flex items-center gap-2 px-6 py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50 transition-colors"
          >
            <TrashIcon className="h-4 w-4" />
            Delete
          </button>
        </div>
      </main>
    </div>
  )
}




