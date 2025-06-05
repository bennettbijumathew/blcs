// These variables are temporary data structures that are used throughout the website.
const student = {
	name: 'Cameron Wolley',
	email: 'camwol@gmail.com',
	yearLevel: 4,
	gender: 'Male',
	age: '15 years, 5 months',
	dateOfBirth: '23/04/2010'
}

const academicProgress = [
	{name: "Overall Progress", result: 85},
	{name: "Reading", result: 95},
	{name: "Writing", result: 55},
	{name: "Speaking", result: 65}
]

// This is the profile component for the school homepage.
// This component will be placed in the homepage layout once the user accesses the page link.
export default function ProfileView() {
	return (
		<>
			<div className="flex justify-between h-fit mb-4 pb-2 border-b-2 border-gray-500">
				<h1 className="font-bold text-lg"> 
					Profile
				</h1>

				<a href="/student/profile">
					<div className="border border-gray-400 pl-2 pr-2 rounded-sm hover:bg-gray-100">
						<p> View More </p>
					</div>
				</a>
			</div>

			<div className="overflow-y-scroll flex-1 min-h-[50vh] max-h-[50vh]">
				{/* Student Information */}
				<div className="flex justify-between mb-4 p-4 border border-gray-400 rounded-md">
					<div className="content-center">
						<h2 className="text-lg font-bold"> 
							{student.name} 
						</h2>

						<p className="text-sm"> 
							Email: {student.email} 
						</p>

						<p className="text-sm"> 
							Year Level: {student.yearLevel} 
						</p>
					</div>

					<div className="h-16 w-16 rounded-sm bg-gray-400"> </div>
				</div>

				{/* Extra Student Information */}
				<div className="flex justify-between mb-4 p-4 border border-gray-400 rounded-md">
					<div className="flex-1 text-center">
						<h3 className="font-bold">
							Gender: 
						</h3>

						<p> 
							{student.gender} 
						</p>
					</div>

					<div className="flex-1 text-center">
						<h3 className="font-bold">
							Age: 
						</h3>

						<p> 
							{student.age} 
						</p>
					</div>

					<div className="flex-1 text-center">
						<h3 className="font-bold">
							Date of Birth: 
						</h3>

						<p> 
							{student.dateOfBirth} 
						</p>
					</div>
				</div>

				{/* Progress Bars */}
				<div className="flex flex-col content-center p-4 border border-gray-400 rounded-md">					
					{academicProgress.map((item) => (
						<div 
							key={item.name}
							className="flex-1 mb-2"
						>
							<div className="flex justify-between content-center pt-2 pb-2">
								<h3 className="font-bold"> 
									{item.name} 
								</h3>

								<p className="flex"> 
									{item.result}%
								</p> 
							</div>

							<div>
								<div className="flex rounded-md bg-gray-400"> 
									<div className="w-85/100 relative h-5 rounded-md bg-emerald-700"> </div>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</>
	)
}