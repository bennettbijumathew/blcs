'use client'
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from "@/components/admin/sidebar";
import { PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";

interface Child {
  id: number;
  fullName: string;
}

interface GuardianForm {
  guardianId: string;
  firstName: string;
  lastName: string;
  username: string;
  temporaryPassword: string;
  dateOfBirth: string;
  address: string;
  phoneNumber: string;
  children: Child[];
}

export default function GuardianCreate() {
  const router = useRouter();
  const [nextChildId, setNextChildId] = useState(1);
  
  const [formData, setFormData] = useState<GuardianForm>({
    guardianId: '',
    firstName: '',
    lastName: '',
    username: '',
    temporaryPassword: '',
    dateOfBirth: '',
    address: '',
    phoneNumber: '',
    children: []
  });

  const handleInputChange = (field: keyof GuardianForm, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addChild = () => {
    const newChild: Child = {
      id: nextChildId,
      fullName: ''
    };
    setFormData(prev => ({
      ...prev,
      children: [...prev.children, newChild]
    }));
    setNextChildId(prev => prev + 1);
  };

  const removeChild = (childId: number) => {
    setFormData(prev => ({
      ...prev,
      children: prev.children.filter(child => child.id !== childId)
    }));
  };

  const updateChildName = (childId: number, fullName: string) => {
    setFormData(prev => ({
      ...prev,
      children: prev.children.map(child =>
        child.id === childId ? { ...child, fullName } : child
      )
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // back end here. psuedo implementation.
    console.log('Guardian data:', formData);
    // Navigate back to guardians list
    router.push('/admin/guardians');
  };

  const handleCancel = () => {
    router.push('/admin/guardians');
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      
      <div className="flex-1">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-semibold text-gray-900">Guardians</h1>
            <div className="flex items-center space-x-3">
              <span className="text-gray-700 font-medium">John Smith</span>
              <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Create Form Content */}
        <div className="p-6 ">
          <form onSubmit={handleSubmit} className="max-w-4xl">
            {/* Create Button */}
            <div className="mb-8">
              <button
                type="submit"
                className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded-md font-medium transition-colors"
              >
                Create
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white rounded-lg border border-gray-300 overflow-hidden p-3">
              {/* Left Column guardian Info */}
              <div className="space-y-6">
                {/* Guardian ID */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Guardian ID
                  </label>
                  <input
                    type="text"
                    value={formData.guardianId}
                    onChange={(e) => handleInputChange('guardianId', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="ID"
                  />
                </div>

                {/* Firstname */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="First Name"
                  />
                </div>

                {/* Lastname */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Last Name"
                  />
                </div>

                {/* Username/Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Username/Email
                  </label>
                  <input
                    type="email"
                    value={formData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Email"
                  />
                </div>

                {/* Temp Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Temporary Password
                  </label>
                  <input
                    type="password"
                    value={formData.temporaryPassword}
                    onChange={(e) => handleInputChange('temporaryPassword', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Temp Pass"
                  />
                </div>

                {/* Date of Birth */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date of Birth
                  </label>
                  <input
                    type="text"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="DD/MM/YYYY"
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address
                  </label>
                  <textarea
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 h-20 resize-none"
                    placeholder="Address"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Number"
                  />
                </div>
              </div>

              {/* Right Column Children */}
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <label className="block text-sm font-medium text-gray-700">
                      Child
                    </label>
                    <button
                      type="button"
                      onClick={addChild}
                      className="inline-flex items-center justify-center w-8 h-8 bg-green-700 text-white rounded-md hover:bg-green-800 transition-colors"
                      title="Add Child"
                    >
                      <PlusIcon className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Children List */}
                  <div className="space-y-3">
                    {formData.children.length === 0 ? (
                      <div className="text-gray-500 text-sm italic">
                        No children added yet. Click the + button to add a child.
                      </div>
                    ) : (
                      formData.children.map((child) => (
                        <div key={child.id} className="flex items-center space-x-2">
                          <div className="flex-1">
                            <label className="block text-xs text-gray-600 mb-1">
                              Full Name
                            </label>
                            <input
                              type="text"
                              value={child.fullName}
                              onChange={(e) => updateChildName(child.id, e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              placeholder="Child's Full Name"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => removeChild(child.id)}
                            className="flex-shrink-0 w-8 h-8 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors flex items-center justify-center mt-5"
                            title="Remove Child"
                          >
                            <XMarkIcon className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 mt-8 pt-6 border-t border-gray-200">
              <button
                type="submit"
                className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded-md font-medium transition-colors"
              >
                Create Guardian
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-md font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}