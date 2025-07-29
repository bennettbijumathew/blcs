import PageHeader from "@/components/teacher/page/page-header";

const pageLink = "https://blcsmelb.org/"

export default function Moodle() {
  return (
		<div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">				
      <PageHeader title="Moodle"/>

      <div className="flex-1 flex flex-col sm:flex-row lg:flex-row gap-x-3 sm:gap-x-4 lg:gap-x-5">
        {/* Main Content Container */}
        <div className="flex-1 border border-gray-400 rounded-lg p-4 space-y-4">
            <div className="bg-green-50 p-4 rounded-md border border-green-200">
              <h2 className="font-semibold text-md mb-2">Course Materials</h2>
              <p className="text-gray-700 mb-3">
                Access your course materials, assignments, and resources through our Moodle platform.
              </p>
              <a
                href={pageLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-700 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors inline-block"
              >
                Access Moodle
              </a>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg border border-gray-300">
              <h2 className="font-semibold text-md mb-2">Recent Activities</h2>
              <ul className="space-y-2 text-gray-700">
                <li>• New assignment posted: Bengali Literature Essay</li>
                <li>• Quiz available: Cultural Traditions</li>
                <li>• Reading material uploaded: Modern Bengali Poetry</li>
              </ul>
            </div>
        </div>
      </div>
    </div>
  )
}
