import { BriefcaseBusiness, CalendarDays, Building2 } from "lucide-react";
import { portfolio } from "../../data/portfolio";

function Experience() {
  const experience = portfolio.experience;

  return (
    <section className="experience-section page-section" id="experience">
      <div className="experience-heading">
        <span className="section-eyebrow">PROFESSIONAL JOURNEY</span>
        <h2>Experience & <span>Growth.</span></h2>
        <p>Practical experience and professional development.</p>
      </div>

      <div className="experience-timeline">
        <div className="experience-timeline-line" />

        <article className="experience-card">
          <div className="experience-marker">
            <BriefcaseBusiness size={20} />
          </div>

          <div className="experience-card-header">
            <div>
              <span className="experience-type">INTERNSHIP</span>
              <h3>{experience.position}</h3>
              <div className="experience-company">
                <Building2 size={16} />
                <span>{experience.company}</span>
              </div>
            </div>

            <span className="experience-duration">
              <CalendarDays size={14} />
              {experience.duration}
            </span>
          </div>

          <div className="experience-divider" />

          <p className="experience-description">
            Gained practical experience in frontend development,
            working with modern web technologies and building user-focused
            web interfaces.
          </p>

          <div className="experience-tags">
            <span>Frontend Development</span>
            <span>React</span>
            <span>Web Development</span>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Experience;
