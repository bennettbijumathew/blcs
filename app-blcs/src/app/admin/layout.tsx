import RoleGuard from "@/components/rbac/role-guard";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return <RoleGuard allowedGroups={["admin"]}>{children}</RoleGuard>;
}
