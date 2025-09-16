import RoleGuard from "@/components/rbac/role-guard";

export default function GuardianLayout({ children }: { children: React.ReactNode }) {
    return <RoleGuard allowedGroups={["guardian"]}>{children}</RoleGuard>;
}
