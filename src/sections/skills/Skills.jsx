import { Code2, Monitor, Server, Database, Layers, Brain } from "lucide-react";
import { skillsData } from "../../data/portfolio";
import Reveal from "../../components/animations/Reveal";

const icons = { code: Code2, monitor: Monitor, server: Server, database: Database, layers: Layers, brain: Brain };

function Skills() {
  return (
    <Reveal direction="up">
      <section className="page-section" id="skills">
        <div className="section-heading">
          <span className="section-eyebrow">WHAT I WORK WITH</span>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-description">Tools and technologies I use to build, develop and improve web applications.</p>
        </div>
        <div className="skills-grid">
          {skillsData.map((group, index) => {
            const Icon = icons[group.icon] || Code2;
            return (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-top"><Icon className="skill-icon" size={23} /><span>0{index + 1}</span></div>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.skills.map(skill => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
              </article>
            );
          })}
        </div>
      </section>
    </Reveal>
  );
}
export default Skills;
