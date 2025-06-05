// These variables are temporary data structures that are used throughout the website.
const classes = [
	{ code: 'COS30017', title: 'Language Basics', color: '#FF88EE' },
	{ code: 'COS10005', title: 'Web Development', color: '#88CCFF' },
	{ code: 'TNE10006', title: 'Computer Networks', color: '#FFCC88' },
	{ code: 'SWE20001', title: 'Agile Development', color: '#AAFF99' },
	{ code: 'COS20007', title: 'Object Oriented Design', color: '#FFD700' },
	{ code: 'COS30043', title: 'Interface Design', color: '#FF9999' },
	{ code: 'COS20019', title: 'Data Structures & Patterns', color: '#66FFCC' },
	{ code: 'INF30029', title: 'Information Security', color: '#CC88FF' },
	{ code: 'COS10009', title: 'Intro to Programming', color: '#FF9966' },
	{ code: 'COS40007', title: 'AI & Machine Learning', color: '#66CCFF' }
];
  
// This is the class component for the school homepage.
// This component will be placed in the homepage layout once the user accesses the page link.
export default function ClassesView() {
	return (
		<>
			<div className="flex justify-between h-fit mb-4 pb-2 border-b-2 border-gray-500">
				<h1 className="font-bold text-lg"> 
					Classes 
				</h1>
				
				<a href="/student/class-list">
					<div className="border border-gray-400 pl-2 pr-2 rounded-sm hover:bg-gray-100">
						<p> View More </p>
					</div>
				</a>
			</div>
					
			<div className="overflow-y-scroll flex-1 min-h-[50vh] max-h-[50vh]">
				{classes.map((item) => (
					<a 
						key={item.code}
						href="student/classes"
					>
						<div className="flex justify-between mb-4 p-4 border border-gray-400 rounded-md hover:bg-gray-100">
							<div className="content-center">
								<p className="text-sm"> 
									{item.code} 
								</p>

								<h2 className="text-md font-bold"> 
									{item.title} 
								</h2>
							</div>

							<div className="h-16 w-16 rounded-sm bg-gray-400"> </div>
						</div>
					</a>
				))}
			</div>
		</>
	)
}