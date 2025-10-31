export default function Page() {
    return (
        <>
            <div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
				<h1 className="font-bold text-lg"> 
					Result View
				</h1>
            </div>

            <div className="flex-1 flex flex-col items-center">
                <h1 className="text-2xl font-bold text-gray-800">Student Not Selected</h1>
                <p className="text-gray-600 mb-6">To review a student&apos;s results, click on a student.</p>
            </div>
        </>
    )
}