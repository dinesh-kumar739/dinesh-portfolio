import Sidebar from "./components/navigation/Sidebar";
import MobileNav from "./components/navigation/MobileNav";
import ScrollControls from "./components/common/ScrollControls";
import Hero from "./sections/home/Hero";
import About from "./sections/about/About";
import Skills from "./sections/skills/Skills";
import Projects from "./sections/projects/Projects";
import CompetitiveProgramming from "./sections/competitive-programming/CompetitiveProgramming";
import Achievements from "./sections/achievements/Achievements";
import Education from "./sections/education/Education";
import Certifications from "./sections/certifications/Certifications";
import Resume from "./sections/resume/Resume";
import SocialLinks from "./sections/social-links/SocialLinks";
import Contact from "./sections/contact/Contact";
import useActiveSection from "./hooks/useActiveSection";
import { portfolio } from "./data/portfolio";

function App() {
  const activeSection = useActiveSection();

  return (
    <>
      <Sidebar activeSection={activeSection} />
      <MobileNav activeSection={activeSection} />

      <main className="main-content">
        <div className="content-container">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <CompetitiveProgramming />
          <Achievements />
          <Education />
          <Certifications />
          <Resume />
          <SocialLinks />
          <Contact />

          <footer className="site-footer">
            <a href="#home" className="footer-brand">DK<span>.</span></a>
            <p>{portfolio.copyright}</p>
            <a href="#home" className="footer-back">Back to top ↑</a>
          </footer>
        </div>
      </main>

      <ScrollControls />
    </>
  );
}

export default App;
