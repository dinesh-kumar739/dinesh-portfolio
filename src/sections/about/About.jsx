import { MapPin, GraduationCap } from "lucide-react";
import { aboutData, portfolio } from "../../data/portfolio";
import Reveal from "../../components/animations/Reveal";

function About() {
  return (
    <Reveal direction="up">
      <section className="page-section" id="about">
        <div className="section-heading">
          <span className="section-eyebrow">{aboutData.eyebrow}</span>
          <h2 className="section-title">{aboutData.title}</h2>
        </div>
        <div className="about-grid">
          <div className="about-copy">
            {aboutData.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            <div className="about-meta">
              <span><GraduationCap size={16} />{portfolio.education.institute}</span>
              <span><MapPin size={16} />{portfolio.location}</span>
            </div>
          </div>
          <div className="about-stats">
            {aboutData.highlights.map((item, index) => (
              <div className="stat-card" key={item.label}>
                <span className="stat-index">0{index + 1}</span>
                <strong className="stat-value">{item.value}</strong>
                <span className="stat-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Reveal>
  );
}
export default About;
