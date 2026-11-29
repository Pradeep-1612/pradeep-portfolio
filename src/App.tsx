import "./index.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import ScrollCue from "./components/ScrollCue";
import Hero from "./sections/hero/Hero";
import Skills from "./sections/skills/Skills";
import Metrics from "./sections/metrics/Metrics";
import Work from "./sections/work/Work";
import Experience from "./sections/experience/Experience";
import Architecture from "./sections/architecture/Architecture";
import Principles from "./sections/principles/Principles";
import Awards from "./sections/awards/Awards";
import { useActiveSection } from "./hooks/useActiveSection";

const CUE_SECTIONS = [
  { id: "hero", cueLabel: "Explore skills" },
  { id: "skills", cueLabel: "Explore impact" },
  { id: "metrics", cueLabel: "Explore my work" },
  { id: "work", cueLabel: "Explore experience" },
  { id: "experience", cueLabel: "Explore architecture" },
  { id: "architecture", cueLabel: "Explore principles" },
  { id: "principles", cueLabel: "Explore awards" },
  { id: "awards", cueLabel: "Back to top" },
];
const SECTION_IDS = CUE_SECTIONS.map((s) => s.id);

function App() {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <div className="portfolio-root">
      <Nav activeSection={activeSection} />
      <main className="portfolio-main">
        <Hero />
        <Skills />
        <Metrics />
        <Work />
        <Experience />
        <Architecture />
        <Principles />
        <Awards />
      </main>
      <Footer />
      <ScrollCue activeSection={activeSection} sections={CUE_SECTIONS} />
    </div>
  );
}

export default App;
