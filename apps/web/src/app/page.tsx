import { Navbar } from "@/components/layout/navigation";
import { HomeContent } from "@/features/home/components/home-content";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HomeContent />
      </main>
    </>
  );
}
