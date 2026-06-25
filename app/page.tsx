import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { Quote } from "@/components/Quote";
import { About } from "@/components/About";
import { SprintFlow } from "@/components/SprintFlow";
import { SkillsGrid } from "@/components/SkillsGrid";
import { PowerTools } from "@/components/PowerTools";
import { Workflow } from "@/components/Workflow";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <Stats />
      <Quote />
      <About />
      <SprintFlow />
      <SkillsGrid />
      <PowerTools />
      <Workflow />
      <Footer />
    </main>
  );
}