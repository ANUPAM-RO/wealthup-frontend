import Header from "@/components/Header";
import RoadmapSection from "@/components/RoadmapSection";
import ScoreSection from "@/components/ScoreSection";

export default function Home() {
  return (
    <main className="dashboard-shell">
      <Header />
      <ScoreSection />
      <RoadmapSection />
    </main>
  );
}
