'use client'
import { useState, useRef, useEffect } from 'react';
import AdminSidebar from "@/components/admin/sidebar";
import { ArrowDownTrayIcon, DocumentTextIcon } from "@heroicons/react/24/outline";
import dayjs, { Dayjs } from "dayjs";

interface BacklogItem {
  id: string;
  name: string;
  downloadLink: string;
  lastAdded: Dayjs;
}

export default function Backlog() {
  const [files, setFiles] = useState<BacklogItem[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchBacklogItems = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/admin/backlog`);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Fetch failed:', response.status, errorText);
        return;
      }
      
      const data = await response.json();
      const backlogItems = data.map((item: { id: string; name: string; downloadLink: string; lastAdded: string }) => ({
        ...item,
        lastAdded: dayjs(item.lastAdded)
      }));
      setFiles(backlogItems);
    } catch (error) {
      console.error('Failed to fetch backlog items:', error);
    }
  };

  // Handle file upload
  const handleFileUpload = async (uploadedFiles: FileList | null) => {
    if (!uploadedFiles) return;

    setUploading(true);
    try {
      for (const file of Array.from(uploadedFiles)) {
        const formData = new FormData();
        formData.append('file', file);
        
        const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/admin/backlog/upload`, {
          method: 'POST',
          body: formData
        });
        
        if (!response.ok) {
          const errorText = await response.text();
          console.error('Upload failed:', response.status, errorText);
          throw new Error(`Upload failed: ${response.status}`);
        }
      }
      
      await fetchBacklogItems(); // Refresh the list
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setUploading(false);
    }
  };

  // Handle file download
  const handleDownload = (file: BacklogItem) => {
    const element = document.createElement('a');
    element.href = file.downloadLink;
    element.download = file.name;
    element.target = '_blank';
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
    // Reset input value to allow same file to be selected again
    if (e.target) {
      e.target.value = '';
    }
  };

  useEffect(() => {
    fetchBacklogItems();
  }, []);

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
              disabled={uploading}
              className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded-md font-medium transition-colors disabled:opacity-50"
            >
              {uploading ? 'Uploading...' : 'Upload Files'}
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
                            Uploaded: {file.lastAdded.format('YYYY-MM-DD')}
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