'use client'
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from "@/components/admin/sidebar";
import { PlusIcon } from "@heroicons/react/24/outline";

// temp fluff data 
const guardiansData = [
  {
    id: "g001",
    firstName: "Bianca",
    lastName: "Hull",
    child: "Coco Hull",
    phoneNumber: "347-826-1934"
  },
  {
    id: "g002", 
    firstName: "Jeff",
    lastName: "Fritz",
    child: "Bruce Fritz",
    phoneNumber: "508-431-7620"
  },
  {
    id: "g003",
    firstName: "Hinata",
    lastName: "Connelly", 
    child: "Hina Connelly",
    phoneNumber: "612-295-8801"
  },
  {
    id: "g004",
    firstName: "Robert",
    lastName: "O'Reilly",
    child: "Erika O'Reilly",
    phoneNumber: "725-903-4478"
  },
  {
    id: "g005",
    firstName: "Bob",
    lastName: "Lowry",
    child: "Bert Lowry", 
    phoneNumber: "413-768-2195"
  },
  {
    id: "g006",
    firstName: "Varay",
    lastName: "Forester",
    child: "Cora Forester",
    phoneNumber: "936-204-5877"
  },
  {
    id: "g007",
    firstName: "Kevin",
    lastName: "Mckee",
    child: "Romana Mckee",
    phoneNumber: "278-619-3008"
  },
  {
    id: "g008",
    firstName: "Jessica", 
    lastName: "Dixon",
    child: "Jackson Dixon",
    phoneNumber: "810-553-7429"
  },
  {
    id: "g009",
    firstName: "Shiny",
    lastName: "Jenkins",
    child: "Aminah Jenkins",
    phoneNumber: "973-284-1672"
  }
];

// Pagination component
const Pagination = ({ currentPage, totalPages, onPageChange }: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) => {
  return (
    <div className="flex justify-center items-center space-x-2 mt-6">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="px-3 py-1 text-gray-500 hover:text-gray-700 disabled:text-gray-300"
      >
        &lt;
      </button>
      
      {[...Array(totalPages)].map((_, index) => {
        const pageNum = index + 1;
        return (
          <button
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
            className={`px-3 py-1 rounded ${
              currentPage === pageNum
                ? 'bg-gray-200 text-gray-900 font-medium'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {pageNum}
          </button>
        );
      })}
      
      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="px-3 py-1 text-gray-500 hover:text-gray-700 disabled:text-gray-300"
      >
        &gt;
      </button>
    </div>
  );
};

export default function Guardians() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [childSearchTerm, setChildSearchTerm] = useState("");
  
  const itemsPerPage = 5; // Show 5 items per page. can be changed later

  // Filter guardians based on search terms
  const filteredGuardians = guardiansData.filter(guardian => {
    const matchesSearch = searchTerm === "" || 
      guardian.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guardian.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guardian.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesChildSearch = childSearchTerm === "" ||
      guardian.child.toLowerCase().includes(childSearchTerm.toLowerCase());
    
    return matchesSearch && matchesChildSearch;
  });

  // Calculate pagination
  const totalItems = filteredGuardians.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentGuardians = filteredGuardians.slice(startIndex, endIndex);

  // Reset to page 1 when search changes
  const handleSearchChange = (value: string, type: 'search' | 'child') => {
    if (type === 'search') {
      setSearchTerm(value);
    } else {
      setChildSearchTerm(value);
    }
    setCurrentPage(1); // Reset to first page when searching
  };

  const handleAddGuardian = () => {
    // Navigate to guardian creation page
    router.push('/admin/guardians/create');
  };

  const handleGuardianClick = (guardianId: string) => {
    // Navigate to the guardian detail page
    router.push(`/admin/guardians/${guardianId}`);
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

        {/* Guardians Content */}
        <div className="p-6">
          {/* Search and Add Section */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            {/* Search Fields */}
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-gray-700 whitespace-nowrap">Search</label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value, 'search')}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Search guardians..."
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-gray-700 whitespace-nowrap">Child</label>
                <input
                  type="text"
                  value={childSearchTerm}
                  onChange={(e) => handleSearchChange(e.target.value, 'child')}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Search by child..."
                />
              </div>
            </div>

            {/* Add Button */}
            <button
              onClick={handleAddGuardian}
              className="inline-flex items-center px-4 py-2 bg-green-700 text-white text-sm font-medium rounded-md hover:bg-green-800 transition-colors"
            >
              <PlusIcon className="w-4 h-4 mr-2" />
              Add
            </button>
          </div>

          {/* Guardians Table */}
          <div className="bg-white rounded-lg border border-gray-300 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                      Guardian ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                      First Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                      Last Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                      Child (Children)
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Phone Number
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentGuardians.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                        {totalItems === 0 ? "No guardians found matching your search criteria." : "No guardians on this page."}
                      </td>
                    </tr>
                  ) : (
                    currentGuardians.map((guardian) => (
                      <tr 
                        key={guardian.id} 
                        className="hover:bg-gray-50 transition-colors cursor-pointer"
                        onClick={() => handleGuardianClick(guardian.id)}
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 border-r border-gray-200">
                          {guardian.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r border-gray-200">
                          {guardian.firstName}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r border-gray-200">
                          {guardian.lastName}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r border-gray-200">
                          {guardian.child}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {guardian.phoneNumber}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {filteredGuardians.length > 0 && (
              <div className="px-6 py-4 border-t border-gray-200">
                <Pagination 
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}