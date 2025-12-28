import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <TopBar />
            <Navbar />
            <main className="min-h-screen">
                {children}
            </main>
            <Footer />
        </div>
    );
}