import BehaviourGraph from "@/components/student/home/behaviour-graph";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

const apiLink = process.env.EXPRESS_JS_API_LINK || "";

async function getProfileData() {
    const cookieStore = await cookies();
    const token = cookieStore.get("cognitoIdToken")?.value;

    if (!token) redirect("/login?error=missingToken");

    const res = await fetch(`${apiLink}/student`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });

    if (!res.ok) {
        const err = await res.json().catch(() => ({ message: "Unknown error" }));
        redirect(`/login?error=${encodeURIComponent(err.message)}`);
    }

    return res.json();
}

export default async function ProfilePage() {
    const data = await getProfileData();

    const detentions = data.incidents.filter((item: any) => (item.incidentType == "Detention")).length;
    const incidents = data.incidents.filter((item: any) => (item.incidentType == "Incident")).length;
    const suspensions = data.incidents.filter((item: any) => (item.incidentType == "Suspension")).length;

        return (
		<>			
			<div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
				<h1 className="font-bold text-lg"> 
					Profile
				</h1>
                
                <Link 
					href="/student/profile" 
					className="flex border border-gray-300 pl-2 pr-2 rounded-sm hover:bg-gray-100 transition-colors"
				>
                    <p className="text-sm self-center select-none"> View More </p>
				</Link>

			</div>

            {/* Student Information */}
            <div className="flex justify-between mb-4 p-4 border border-gray-400 rounded-md">
                <div className="content-center">
                    <h2 className="text-lg font-bold"> 
                        {data.cognito.firstName} {data.cognito.lastName} 
                    </h2>

                    <p className="text-sm"> 
                        Email: {data.cognito.email} 
                    </p>
                </div>                
            </div>

            <div className="flex flex-col flex-1 space-between p-4 border border-gray-400 rounded-md">
                <h2 className="text-lg font-bold"> 
                    Behaviour
                </h2>

                <BehaviourGraph detentions={detentions} incidents={incidents} suspensions={suspensions}/>

                <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-orange-100 p-2 rounded">
                        <div className="text-lg font-bold text-orange-800">{detentions}</div>
                        <div className="text-xs text-orange-600">Detentions</div>
                    </div>

                    <div className="bg-red-100 p-2 rounded">
                        <div className="text-lg font-bold text-red-800">{incidents}</div>
                        <div className="text-xs text-red-600">Incidents</div>
                    </div>
                    
                    <div className="bg-red-200 p-2 rounded">
                        <div className="text-lg font-bold text-red-900">{suspensions}</div>
                        <div className="text-xs text-red-700">Suspensions</div>
                    </div>
                </div>

            </div>

        </>



    )
}
