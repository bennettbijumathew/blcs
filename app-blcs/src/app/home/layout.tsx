
import Footer from "@/components/guardian/common/footer";
import PublicHeader from "@/components/home/header";

interface HomeLayoutProps {
  children: React.ReactNode;
}

export default function HomeLayout({ children }: HomeLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <PublicHeader />
      {children}
      <Footer />
    </div>
  );
}