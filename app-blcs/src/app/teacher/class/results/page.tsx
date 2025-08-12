export default function Page() {
    return (
        <>
            <div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
				<h1 className="font-bold text-lg"> 
					Result View
				</h1>
            </div>

            <div className="h-full flex flex-col items-center justify-center">
                <h1 className="font-semibold text-lg w-50 text-center"> Student Not Selected </h1>

                <p> To review a student's results, click on a student </p>
            </div>
        </>
    )
}