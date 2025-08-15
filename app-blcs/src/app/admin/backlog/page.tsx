'use client'
import { useState, useRef } from 'react';
import AdminSidebar from "@/components/admin/sidebar";
import { ArrowDownTrayIcon, DocumentTextIcon } from "@heroicons/react/24/outline";

// Sample files data (this would come from backend later)
const initialFiles = [
  { id: 1, name: "Annual_Report_2024.pdf", uploadDate: "2024-03-15", size: "2.3 MB" },
  { id: 2, name: "Resume_John_Doe.pdf", uploadDate: "2024-03-14", size: "1.1 MB" },
  { id: 3, name: "Project_Proposal_Website.pdf", uploadDate: "2024-03-13", size: "856 KB" },
  { id: 4, name: "Invoice_1023_March.pdf", uploadDate: "2024-03-12", size: "245 KB" },
  { id: 5, name: "Meeting_Minutes_2025-05-01.pdf", uploadDate: "2024-03-11", size: "432 KB" },
  { id: 6, name: "User_Manual_V2.1.pdf", uploadDate: "2024-03-10", size: "3.2 MB" },
  { id: 7, name: "Class_10_Biology_Notes.pdf", uploadDate: "2024-03-09", size: "1.8 MB" },
  { id: 8, name: "Moodle_Integration_Guide.pdf", uploadDate: "2024-03-08", size: "967 KB" },
  { id: 9, name: "Travel_Itinerary_Italy_Trip.pdf", uploadDate: "2024-03-07", size: "621 KB" },
  { id: 10, name: "Financial_Statement_Q1_2025.pdf", uploadDate: "2024-03-06", size: "1.4 MB" },
  { id: 11, name: "Zoom_Training_Schedule.pdf", uploadDate: "2024-03-05", size: "298 KB" },
  { id: 12, name: "Bengali_Grammar_Worksheet.pdf", uploadDate: "2024-03-04", size: "712 KB" }
];

export default function Backlog() {
  const [files, setFiles] = useState(initialFiles);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle file upload
  const handleFileUpload = (uploadedFiles: FileList | null) => {
    if (!uploadedFiles) return;

    const newFiles = Array.from(uploadedFiles).map((file, index) => ({
      id: files.length + index + 1,
      name: file.name,
      uploadDate: new Date().toISOString().split('T')[0],
      size: formatFileSize(file.size),
      file: file // Store the actual file object for download
    }));

    setFiles(prev => [...newFiles, ...prev]);
  };

  // Format file size
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  // Handle file download
  const handleDownload = (file: typeof initialFiles[0]) => {
    // In a real app, this would download from the server. Future back end linking requirred.
    // For now it'll create a dummy download
    const element = document.createElement('a');
    element.href = '#'; // this would be the file URL from server later.
    element.download = file.name;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFileUpload(e.dataTransfer.files);
  };

  // Handle click upload
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileUpload(e.target.files);
    // Resett input value to allow same file to be selected again
    if (e.target) {
      e.target.value = '';
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      
      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-semibold text-gray-900">Backlog</h1>
            <div className="flex items-center space-x-3">
              <span className="text-gray-700 font-medium">John Smith</span>
              <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Backlog Contrnt */}
        <div className="p-6">
          {/* Upload Section */}
          <div className="mb-8">
            <button
              onClick={handleUploadClick}
              className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded-md font-medium transition-colors"
            >
              Upload Files
            </button>
            
            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={handleFileSelect}
              accept=".pdf,.txt,.doc,.docx,.png,.jpg,.jpeg"
            />
          </div>

          {/* Drag and Drop Zone */}
          <div
            className={`border-2 border-dashed rounded-lg p-8 mb-8 text-center transition-colors ${
              dragOver 
                ? 'border-green-400 bg-green-50' 
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <DocumentTextIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">
              Drag and drop files here, or{' '}
              <button 
                onClick={handleUploadClick}
                className="text-green-700 hover:text-green-800 font-medium"
              >
                browse files
              </button>
            </p>
            <p className="text-sm text-gray-500">
              Supports PDF, TXT, DOC, DOCX, PNG, JPG files
            </p>
          </div>

          {/* Files List */}
          <div className="bg-white rounded-lg border border-gray-300">
            {files.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                No files uploaded yet. Upload your first file to get started.
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {files.map((file) => (
                  <div key={file.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <DocumentTextIcon className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{file.name}</p>
                          <p className="text-xs text-gray-500">
                            Uploaded: {file.uploadDate} • {file.size}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDownload(file)}
                        className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                        title="Download file"
                      >
                        <ArrowDownTrayIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}