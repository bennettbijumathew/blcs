import Sidebar from "@/components/guardian/common/sidebar"

interface ChildLayoutProps {
    children: React.ReactNode 
}

export default function GuardianChildLayout(props: ChildLayoutProps) {
    return (
        <div className="flex flex-col sm:flex-row flex-1 overflow-hidden p-6 gap-x-6">
            <Sidebar/>
            
            {props.children}
        </div>
    )
}