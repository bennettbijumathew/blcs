"use client"

import { useState } from "react"
import {
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  ListBulletIcon,
  NumberedListIcon,
  CodeBracketIcon,
  ChatBubbleBottomCenterTextIcon,
  PaperClipIcon,
  PhotoIcon,
  LinkIcon,
  PaintBrushIcon,
} from "@heroicons/react/24/outline"

interface RichTextEditorProps {
  onSend: (content: string) => void
  onCancel: () => void // <--- ADDED THIS LINE
  placeholder?: string
}

export default function RichTextEditor({ onSend, onCancel, placeholder = "Enter your message" }: RichTextEditorProps) {
  const [content, setContent] = useState("")

  const handleSend = () => {
    if (content.trim()) {
      onSend(content)
      setContent("") // Clear input after sending
    }
  }

  const handleCancel = () => {
    setContent("") // Clear content on cancel as well
    onCancel() // Call the onCancel prop function
  }

  const formatButtons = [
    { icon: "T", label: "Text", action: () => {} },
    { icon: BoldIcon, label: "Bold", action: () => {} },
    { icon: ItalicIcon, label: "Italic", action: () => {} },
    { icon: UnderlineIcon, label: "Underline", action: () => {} },
    { icon: "S", label: "Strikethrough", action: () => {} },
    { icon: PaintBrushIcon, label: "Text Color", action: () => {} },
    { icon: ListBulletIcon, label: "Bullet List", action: () => {} },
    { icon: NumberedListIcon, label: "Numbered List", action: () => {} },
    { icon: CodeBracketIcon, label: "Code Block", action: () => {} },
    { icon: ChatBubbleBottomCenterTextIcon, label: "Quote", action: () => {} },
    { icon: PaperClipIcon, label: "Attach File", action: () => {} },
    { icon: PhotoIcon, label: "Insert Image", action: () => {} },
    { icon: LinkIcon, label: "Insert Link", action: () => {} },
  ]

  return (
    <div className="border border-gray-300 rounded-lg bg-white">
      {/* Toolbar */}
      <div className="flex items-center space-x-1 p-2 border-b border-gray-200 overflow-x-auto">
        {formatButtons.map((button, index) => (
          <button
            key={index}
            onClick={button.action}
            className="p-2 hover:bg-gray-100 rounded transition-colors"
            title={button.label}
          >
            {typeof button.icon === "string" ? (
              <span className="text-sm font-medium w-4 h-4 flex items-center justify-center">{button.icon}</span>
            ) : (
              <button.icon className="w-4 h-4" />
            )}
          </button>
        ))}
      </div>

      {/* Textarea */}
      <div className="p-4">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={placeholder}
          className="w-full h-32 resize-none border-none outline-none text-gray-700"
        />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between p-4 border-t border-gray-200">
        <button onClick={handleCancel} className="text-gray-500 hover:text-gray-700 text-sm">
          Cancel
        </button>{" "}
        {/* Changed "Delete draft" to "Cancel" and linked to handleCancel */}
        {/* Status & Send */}
        <div className="flex items-center space-x-3">
          <button
            onClick={handleSend}
            disabled={!content.trim()} // Disable send if content is empty
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors flex items-center space-x-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>Send</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
