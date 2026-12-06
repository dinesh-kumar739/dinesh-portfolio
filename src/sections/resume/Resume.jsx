
import Reveal from "../../components/animations/Reveal";

const resumeUrl = "/resume/Dinesh_Kushwaha_Resume.pdf";

export default function Resume() {
  return (
    <section id="resume" className="section resume-section">
      <Reveal direction="up">
        <div className="section-heading">
          <span className="section-eyebrow">MY RESUME</span>
          <h2>My professional <span>journey.</span></h2>
          <p>
            Explore my education, technical skills, projects and
            professional profile.
          </p>
        </div>
      </Reveal>

      <Reveal direction="up" delay={0.15}>
        <div className="resume-actions">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="resume-action resume-view"
          >
            View Resume ↗
          </a>

          <a
            href={resumeUrl}
            download="Dinesh_Kushwaha_Resume.pdf"
            className="resume-action resume-download"
          >
            Download Resume ↓
          </a>
        </div>

        <div className="resume-pdf-viewport">
          <div className="resume-a4-page">
            <iframe
              src={`${resumeUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
              title="Dinesh Kushwaha Resume"
              className="resume-pdf-frame"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
