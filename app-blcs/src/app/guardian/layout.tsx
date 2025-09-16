import Footer from "@/components/guardian/common/footer";
import NavHeader from "@/components/guardian/common/header";
import RoleGuard from "@/components/rbac/role-guard";

interface GuardianLayoutProps {
    children: React.ReactNode 
}

export default function GuardianLayout(props: GuardianLayoutProps) {
    return ( 
        <RoleGuard allowedGroups={["guardian"]}>
            <div className="flex flex-col min-h-screen bg-gray-50">
                <NavHeader/>
                    
                {props.children}

                <Footer/>
            </div>
        </RoleGuard>
    );
}