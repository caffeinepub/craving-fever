import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "./components/Navbar";
import { AboutSection } from "./sections/AboutSection";
import { CommunitySection } from "./sections/CommunitySection";
import { FeastSection } from "./sections/FeastSection";
import { FooterSection } from "./sections/FooterSection";
import { HomeSection } from "./sections/HomeSection";
import { TalesSection } from "./sections/TalesSection";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HomeSection />
        <AboutSection />
        <TalesSection />
        <CommunitySection />
        <FeastSection />
      </main>
      <FooterSection />
      <Toaster position="bottom-right" richColors />
    </div>
  );
}
