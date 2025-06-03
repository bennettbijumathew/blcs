// This is the school website component for the school homepage.
// This component will be placed in the homepage layout once the user accesses the page link.
export default function SchoolView() {
    return (
        <>
            <div className="h-fit mb-4 pb-2 border-b-2 border-gray-500">
				<h1 className="font-bold text-lg"> 
					BLCS Website
				</h1>
			</div>

            <div className="h-full text-center justify-items-center content-center ">
                <h1> You are about to leave the website </h1>

                <a href="https://blcsmelb.org/">
                    <div>
                        <p> Leave Website </p>
                    </div>
                </a>
            </div>
        </>
    )
}
