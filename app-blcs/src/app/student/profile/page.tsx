// These variables are temporary data structures that are used throughout the website.
const student = {
	name: 'Cameron Wolley',
	email: 'camwol@gmail.com',
	yearLevel: 4,
	gender: 'Male',
	age: '15 years, 5 months',
	dateOfBirth: '23/04/2010',
    allergens: 'Peanuts, Dust',
    conditions: 'Asthma, Eczema'
}

const emergencyContact =  [
    {name: 'Leannne Woolley', phoneNumber: '0433687213'},
    {name: 'Christopher Woolley', phoneNumber: '0491821332'}
]

const behaviour = [
    {type: 'Detentions', amount: 3},
    {type: 'Incidents', amount: 2},
    {type: 'Suspensions', amount: 1}
]

const academicProgress = [
	{name: "Overall Progress", result: 85},
	{name: "Reading", result: 95},
	{name: "Writing", result: 55},
	{name: "Speaking", result: 65}
]


export default function Timetable() {
	return (
		<div className="h-auto m-3 sm:m-4 lg:m-5">
            <div className="flex flex-col md:flex-row gap-x-3 sm:gap-x-4 lg:gap-x-5">
                <div className="flex-1">
                    {/* Information Overview */}
                    <section className="flex flex-1 flex-col border border-gray-400 rounded-lg p-4">
                        <div className="flex justify-between mb-4 border-b-2 border-gray-500 flex-1 w-full pb-4">
                            <div className="content-center">
                                <h2 className="text-lg font-bold"> {student.name} </h2>
                                <p className="text-sm"> Email: {student.email} </p>
                                <p className="text-sm"> Year Level: {student.yearLevel} </p>
                            </div>

                            <div className="h-16 w-16 rounded-sm bg-gray-400"> </div>
                        </div>
                        
                        <div className="mb-4 border-b-2 border-gray-500 w-full pb-4">
                            <div className="pb-2 pt-2">
                                <h1 className="font-semibold"> Gender </h1>
                                <p> {student.gender} </p>
                            </div>                            

                            <div className="pb-2 pt-2">
                                <h1 className="font-semibold"> Age </h1>
                                <p> {student.age} </p>
                            </div>

                            <div className="pb-2 pt-2">
                                <h1 className="font-semibold"> Date of Birth </h1>
                                <p> {student.dateOfBirth} </p>
                            </div>
                        </div>

                        <div>
                            <div className="pb-2 pt-2">
                                <h1 className="font-semibold"> Allergens </h1>
                                <p> {student.allergens} </p>
                            </div>                            

                            <div className="pb-2 pt-2">
                                <h1 className="font-semibold"> Conditions </h1>
                                <p> {student.conditions} </p>
                            </div>
                        </div>
                    </section>  

                    {/* Emergency Contacts */}
                    <section className="flex flex-1 flex-col border border-gray-400 rounded-lg p-4 mt-3 sm:mt-4 lg:mt-5">
                        <div className="h-fit border-b-2 pb-2 mb-2 border-gray-500 flex-1 w-full">
                            <h2 className="text-lg font-bold"> Emergency Contacts </h2>
                        </div>

                        {emergencyContact.map((contact) => (
                            <div className="pb-2 pt-2" key={contact.name}>
                                <h1 className="font-semibold"> {contact.name} </h1>
                                <p> {contact.phoneNumber} </p>
                            </div>
                        ))}
                    </section>
                </div>                

                <div className="flex-1">
                    {/* Behaviour */}
                    <section className="flex flex-1 flex-col border border-gray-400 rounded-lg p-4">
                        <div className="h-fit border-b-2 pb-2 mb-2 border-gray-500 flex-1 w-full">
                            <h2 className="text-lg font-bold"> Behaviour </h2>
                        </div>

                        <div className="flex justify-between mb-4 p-4">
                            {behaviour.map((item) => (
                                <div className="flex-1 text-center" key={item.type}>
                                    <h3 className="font-bold"> {item.type} </h3>
                                    <p> {item.amount} </p>
                                </div>
                            ))}
                        </div>

                    </section>                    

                    {/* Attendance */}
                    <section className="flex flex-1 flex-col border border-gray-400 rounded-lg p-4 mt-3 sm:mt-4 lg:mt-5 ">
                        <div>

                        </div>
                    </section>
                </div>

                <div className="flex-1">
                    {/* Academic Progress */}
                    <section className="flex flex-1 flex-col border border-gray-400 rounded-lg p-4">
                        <div className="h-fit border-b-2 pb-2 mb-2 border-gray-500 flex-1 w-full">
                            <h2 className="text-lg font-bold"> Academic Progress </h2>
                        </div>

                        <div className="flex flex-col content-center ">					
                            {academicProgress.map((item) => (
                                <div key={item.name} className="flex-1 mb-2">
                                    <div className="flex justify-between content-center pt-2 pb-2">
                                        <h3> {item.name} </h3>
                                        <p className="flex font-semibold"> {item.result}% </p> 
                                    </div>

                                    <div>
                                        <div className="flex rounded-md bg-gray-400"> 
                                            <div className="w-85/100 relative h-5 rounded-md bg-emerald-700"> </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </section>                    

                    {/* Upcoming Events */}
                    <section className="flex flex-1 flex-col border border-gray-400 rounded-lg p-4 mt-3 sm:mt-4 lg:mt-5">
                        <div>

                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}
                    // {/* Information Overview - old*/}
                    // <section className="flex flex-1 flex-col border border-gray-400 rounded-lg p-4">
                        // <div className="flex justify-between mb-4 border-b-2 border-gray-500 flex-1 w-100 pb-4">
                        //     <div className="content-center">
                        //         <h2 className="text-lg font-bold"> 
                        //             {student.name} 
                        //         </h2>

                        //         <p className="text-sm"> 
                        //             Email: {student.email} 
                        //         </p>

                        //         <p className="text-sm"> 
                        //             Year Level: {student.yearLevel} 
                        //         </p>
                        //     </div>

                        //     <div className="h-16 w-16 rounded-sm bg-gray-400"> 
                        //         {/* Student's icon is inserted here */}
                        //     </div>
                        // </div>
                    // </section>
