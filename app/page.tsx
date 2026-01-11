import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Socials from "@/components/Socials";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#121212] text-white selection:bg-white selection:text-black">
      {/* Scroll Section */}
      <div className="relative">
        <Overlay />
        <ScrollyCanvas />
      </div>

      {/* Content Section */}
      <Socials />

      {/* Footer */}
      <footer className="py-12 text-center text-white/30 text-sm">
        <p>&copy; {new Date().getFullYear()} KnavE. All rights reserved.</p>
      </footer>
    </main>
  );
}
