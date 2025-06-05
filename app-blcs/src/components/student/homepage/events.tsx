// These variables are temporary data structures that are used throughout the website.

const events = [
	{ name: 'Orientation Day', date: 'Saturday, 1 February 2025', consentGiven: true },
	{ name: 'Hackathon', date: 'Saturday, 15 March 2025', consentGiven: false },
	{ name: 'Career Fair', date: 'Thursday, 10 April 2025', consentGiven: true },
	{ name: 'Guest Lecture: AI in Industry', date: 'Monday, 5 May 2025', consentGiven: true },
	{ name: 'Team Building Workshop', date: 'Friday, 20 June 2025', consentGiven: false },
	{ name: 'Semester Break Trip', date: 'Tuesday, 1 July 2025', consentGiven: true },
	{ name: 'Tech Expo', date: 'Friday, 22 August 2025', consentGiven: true },
	{ name: 'Exam Prep Seminar', date: 'Wednesday, 10 September 2025', consentGiven: false },
	{ name: 'Open Day', date: 'Sunday, 5 October 2025', consentGiven: true },
	{ name: 'End of Year Party', date: 'Sunday, 30 November 2025', consentGiven: true }
];  
  
// This is the events component for the school homepage.
// This component will be placed in the homepage layout once the user accesses the page link.
export default function EventsView() {
	return (
		<>
			<div className="flex justify-between h-fit mb-4 pb-2 border-b-2 border-gray-500">
				<h1 className="font-bold text-lg"> 
					Events 
				</h1>

				<a href="student/events">
					<div className="border border-gray-400 pl-2 pr-2 rounded-sm hover:bg-gray-100">
						<p> View More </p>
					</div>
				</a>
			</div>

			<div className="overflow-y-scroll flex-1 min-h-[50vh] max-h-[50vh]">
				{/* Event Buttons - For each class, a button is shown on the page. */}
				{events.map((item) => (
					<a 
						key={item.name}
						href="student/events/1"
					>
						<div className="flex justify-between mb-4 p-4 border border-gray-400 rounded-md hover:bg-gray-100">
							<div className="content-center">
								<h2 className="text-md font-bold"> 
									{item.name} 
								</h2>

								<p className="text-sm"> 
									{item.date} 
								</p>
							</div>

							{
								// Shows differents elements based on the consent given for each event. 
								item.consentGiven === true 
								?
								<div className="content-center w-40 pl-2 pr-2 border border-emerald-300 rounded-sm bg-emerald-200">
									<p className="text-center"> 
										Consent Given: Yes
									</p>
								</div>
								:
								<div className="content-center w-40 pl-2 pr-2 border border-red-400 rounded-sm bg-red-300">
									<p className="text-center"> 
										Consent Given: No
									</p>
								</div>						
							}

						</div>
					</a>
				))}
			</div>
		</>
	)
}