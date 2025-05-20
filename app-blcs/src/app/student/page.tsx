// Temporary Data Structures
const student = {
	name: 'Cameron Wolley'
}

const currentDate = 'Wednesday, 20 May 2025'

export default function Home() {
	return (
		<div className="min-h-screen bg-rose-100 sm:bg-fuchsia-100 lg:bg-indigo-100">
			<div className="flex justify-between border border-gray-400 p-4 rounded-lg h-fit sm:h-20 lg:h-22 m-2 sm:m-4 lg:m-4">
				<div className="flex-1 content-center text-left">
					<h1 className="font-bold"> Welcome, {student.name} </h1>
				</div>

				<div className="flex-1 content-center text-right">
					<h1> {currentDate} </h1>
				</div>
			</div>
		</div>
	)
}