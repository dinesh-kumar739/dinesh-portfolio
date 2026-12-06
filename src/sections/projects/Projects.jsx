import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { projectsData } from "../../data/portfolio";
import Reveal from "../../components/animations/Reveal";
import vastraPreview from "../../assets/images/projects/vastra-preview.png";
import tarangPreview from "../../assets/images/projects/tarang-preview.png";
import portfolioPreview from "../../assets/images/projects/portfolio-preview.png";

function getProjectImage(title = "") {
  const name = title.toLowerCase();
  if (name.includes("vastra")) return vastraPreview;
  if (name.includes("tarang")) return tarangPreview;
  return portfolioPreview;
}

function Projects() {
  return (
    <Reveal direction="up">
      <section className="page-section" id="projects">
        <div className="section-heading">
          <span className="section-eyebrow">SELECTED WORK</span>
          <h2 className="section-title">Projects I've Built</h2>
          <p className="section-description">A selection of applications built through practical development and problem-solving.</p>
        </div>
        <div className="project-grid">
          {projectsData.map(project => (
            <article className="project-card" key={project.number}>
              <div className="project-image-wrap">
                <img src={getProjectImage(project.title)} alt={`${project.title} project preview`} loading="lazy" />
                <span className="project-image-index">PROJECT / {project.number}</span>
              </div>
              <div className="project-info">
                <span className="project-number">FEATURED PROJECT</span>
                <h3>{project.title}</h3>
                <span className="project-category">{project.category}</span>
                <p>{project.description}</p>
                <ul className="project-details">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
                <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                <div className="project-links">
                  {project.live && <a href={project.live} target="_blank" rel="noreferrer"><ExternalLink size={14} /> Live Project</a>}
                  {project.github && <a href={project.github} target="_blank" rel="noreferrer"><Code2 size={14} /> Source Code</a>}
                  {project.linkedin && <a href={project.linkedin} target="_blank" rel="noreferrer"><ArrowUpRight size={14} /> Details</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Reveal>
  );
}
export default Projects;
