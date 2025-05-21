const student = {
	name: 'Cameron Wolley'
}

const currentDate = 'Wednesday, 20 May 2025'

const links = [
	{ name: "Messages", href: "/student/homepage/messages"},
	{ name: "Classes", href: "/" },
	{ name: "Timetable", href: "/"},
	{ name: "My Profile", href: "/"},
	{ name: "Events", href: "/"},
	{ name: "BLCS Website", href: "/"}
]

export default function HomepageLayout({ children, }: { children: React.ReactNode }) {
	return (
		<div className="min-h-screen">
			<div className="flex-1 content-center text-center bg-rose-400 sm:bg-fuchsia-400 lg:bg-indigo-400 w-full h-24">
				<p> 
					student/homepage 
				</p>
			</div>

			<div className="m-2 sm:m-4 lg:m-6">
				<div className="flex justify-between border border-gray-400 p-4 rounded-lg h-fit sm:h-20 lg:h-22 mb-2 sm:mb-4 lg:mb-6">
					<div className="flex-1 content-center text-left">
						<h1 className="font-bold"> 
							Welcome, {student.name} 
						</h1>
					</div>

					<div className="flex-1 content-center text-right">
						<h1> 
							{currentDate} 
						</h1>
					</div>
				</div>

				<div className="flex flex-col sm:flex-row lg:flex-row h-auto">
					<div className="flex-1 justify-between border border-gray-400 p-4 rounded-lg h-auto mr-1 sm:mr-2 lg:mr-3">
						<div className="border-b-2 border-gray-500 pb-2 h-fit">
							<h1 className="font-bold text-lg"> 
								Links 
							</h1>
						</div>

						<div className="grid mt-4 mb-4 gap-4 grid-cols-1 grid-rows-1 sm:grid-cols-2 sm:grid-rows-3 lg:grid-cols-2 lg:grid-rows-3">
							{links.map((item) => (
								<a
									key={item.name}
									href={item.href}
									className="font-semibold"
								>
									<div className="flex items-center border border-gray-400 p-4 p-4 rounded-md h-18 sm:h-20 lg:h-28">
										<div className="flex-1"> 
											icon 			
										</div>

										<div className="flex-1 text-right"> 
											<p>
												{item.name} 
											</p>
										</div>
									</div>
								</a>
							))}
						</div>
					</div>

					<div className="flex-1 justify-between border border-gray-400 p-4 rounded-lg h-auto ml-1 sm:ml-2 lg:ml-3">
						{children}
					</div>
				</div>
			</div>
		</div>
	)
}