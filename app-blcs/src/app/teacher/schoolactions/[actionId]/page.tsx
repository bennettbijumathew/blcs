import PageHeader from '@/components/teacher/page/header';
import { ChevronLeftIcon, UserIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

interface SchoolAction {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  createdAt: string;
  acknowledgedByCurrentTeacher: boolean;
  totalAcknowledgments: number;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());


export default async function SchoolActionPage({params,}: { params: Promise<{ actionId: string }>}) {
	const actionId = (await params).actionId
	
	// Fetch the specific action from the API
	let action: SchoolAction | null = null;
	try {
		const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/teacher/schoolactions`, {
			cache: 'no-store'
		});
		if (response.ok) {
			const actions: SchoolAction[] = await response.json();
			action = actions.find(a => a.id === actionId) || null;
		}
	} catch (error) {
		console.error('Error fetching action:', error);
	}

	// Render a loading state or redirect message if action data is not available
	if (!action) {
		return <div className="p-6 text-center text-gray-500">School action not available</div>;
	}

	return (
		<div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
			{/* Action Title */}
			<PageHeader title={action.title}>
				<Link
					href="/teacher/schoolactions"
					className="flex justify-between rounded-md items-center min-w-50 sm:min-w-40 lg:min-w-40 p-2 pr-2.5 border border-gray-300 hover:bg-gray-100 transition-colors cursor-pointer"
				>
					<ChevronLeftIcon className="size-4"/>
					<p className="text-sm sm:text-base"> Back to Actions </p>
				</Link>
			</PageHeader>
			
			{/* Content */}
			<div className="flex-1 mb-3 sm:mb-4 lg:mb-5 p-4 border border-gray-400 rounded-lg">
				{/* Action Details */}
				<div className="flex items-center gap-3 mb-6">
					<div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
						action.priority === 'high' ? 'bg-red-100 border-red-300' :
						action.priority === 'medium' ? 'bg-yellow-100 border-yellow-300' :
						'bg-blue-100 border-blue-300'
					}`}>
						<UserIcon className="w-6 h-6 text-gray-600" />
					</div>

					<div>
						<h3 className="text-lg font-semibold text-black">School Administration</h3>
						<p className="text-gray-500 text-sm">Created {new Date(action.createdAt).toLocaleDateString()}</p>
						<span className={`px-2 py-1 rounded-full text-xs font-medium ${
							action.priority === 'high' ? 'bg-red-100 text-red-800' :
							action.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
							'bg-blue-100 text-blue-800'
						}`}>
							{action.priority.toUpperCase()} PRIORITY
						</span>
					</div>
				</div>

				{/* Action Description */}
				<div className="text-gray-800 leading-relaxed space-y-3">
					<p>{action.description}</p>
				</div>

				{/* Action Status */}
				<div className="flex gap-4 mt-6 pt-4 border-t border-gray-200">
					<div className="text-sm text-gray-600">
						<strong>Status:</strong> {action.acknowledgedByCurrentTeacher ? 'Acknowledged' : 'Pending'}
					</div>
					<div className="text-sm text-gray-600">
						<strong>Total Acknowledgments:</strong> {action.totalAcknowledgments}
					</div>
				</div>
			</div>
		</div>
  );
}
