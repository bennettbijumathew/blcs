'use client'
import Schedule from '@/components/student/schedule/schedule'
import QuickAccessSidebar from "@/components/student/quick-access/sidebar";


export default function ClassSchedule() {
	return (
		<div className="flex flex-col sm:flex-row lg:flex-row m-3 sm:m-4 lg:m-5 gap-x-3 sm:gap-x-4 lg:gap-x-5 items-start">
        	<QuickAccessSidebar />
      		
			<div className="flex-1">
				<section className="flex mb-3 sm:mb-4 lg:mb-5 p-4 border border-gray-400 rounded-lg">
					<div className="flex-1 content-center text-left">
						<Schedule/>
					</div>
				</section>
				</div>
			</div>
    )
}
