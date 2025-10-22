import HomeViewButtons from "@/components/student/home/view-buttons"
import dayjs, { Dayjs } from "dayjs"
import { cookies } from "next/headers";

const apiLink = process.env.EXPRESS_JS_API_LINK || "";

// These variables are temporary data structures that are used throughout the website.
const currentDate: Dayjs = dayjs()

async function getUser() {
	try {
		const cookieStore = await cookies();

		// Gets the user details from the Cognito Token stored in the cookies
		const response = await fetch(`${apiLink}/session/getUserDetails`, {
			method: "GET",
			headers: {
				Authorization: `Bearer ${cookieStore.get("cognitoIdToken")?.value}`,
				ContentType: "application/json"
			},
			credentials: "include"
		})

		const data = await response.json()

		return {
			username: `Teacher::${data.username}`,
			firstName: data.firstName,
			lastName: data.lastName
		}
	} 
	catch (error) {
		console.error(error)
		return null
	}
}

// For the student homepage, the layout is created with a place to store the page's current view such as events list. 
export default async function StudentHomeLayout({ children, }: { children: React.ReactNode }) {
	const user = await getUser()

	return (
		<div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
			{/* This section is the welcome header */}
			<section className="flex items-center justify-between min-h-fit sm:min-h-20 lg:min-h-22 p-4 border border-gray-400 rounded-lg">
				<h1 className="text-lg text-left font-bold">
					{
						user != null
						?
						`Welcome, ${user.firstName} ${user.lastName}`
						:
						null
					}
				</h1>

				<p className="text-right">
					{currentDate.format('dddd, MMMM D, YYYY')}
				</p>
			</section>

			<main className="flex flex-grow flex-col sm:flex-row lg:flex-row gap-x-3 sm:gap-x-4 lg:gap-x-5 mb-3 sm:mb-4 lg:mb-5">
				{/* This section shows the buttons to see each view */}
				<section className="flex flex-1 flex-col p-4 border border-gray-400 rounded-lg overflow-hidden mb-3 sm:mb-0 lg:mb-0">
					<div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
						<h1 className="font-bold text-lg">
							School Links
						</h1>
					</div>

					<div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 grid-rows-1 sm:grid-rows-3 lg:grid-rows-3 h-full gap-4">
						{/* View Buttons - A new view is shown on the layout when the button is pressed */}
						<HomeViewButtons/>
					</div>
				</section>
						
				{/* The selected view is placed here */}
				<section className="flex flex-1 flex-col p-4 border border-gray-400 rounded-lg ">
					{children}
				</section>
			</main>
		</div>
	);
}
