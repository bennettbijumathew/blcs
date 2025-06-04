export default function Moodle() {
  return (
    <div className="p-6">
      <div className="h-fit mb-4 pb-2 border-b-2 border-gray-500">
        <h1 className="font-bold text-lg">Moodle</h1>
      </div>

      <div className="space-y-4">
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <h2 className="font-semibold text-md mb-2">Course Materials</h2>
          <p className="text-gray-700 mb-3">
            Access your course materials, assignments, and resources through our Moodle platform.
          </p>
          <a
            href="https://blcsmelb.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors inline-block"
          >
            Access Moodle
          </a>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <h2 className="font-semibold text-md mb-2">Recent Activities</h2>
          <ul className="space-y-2 text-gray-700">
            <li>• New assignment posted: Bengali Literature Essay</li>
            <li>• Quiz available: Cultural Traditions</li>
            <li>• Reading material uploaded: Modern Bengali Poetry</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
