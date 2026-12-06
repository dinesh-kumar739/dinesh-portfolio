import { FileBadge, BookOpen } from "lucide-react";
import Reveal from "../../components/animations/Reveal";

function Certifications() {
  return (
    <Reveal direction="up">
      <section className="page-section" id="certifications">
        <div className="section-heading">
          <span className="section-eyebrow">LEARNING & DEVELOPMENT</span>
          <h2 className="section-title">Certifications</h2>
          <p className="section-description">A space for verified courses, certifications and learning milestones.</p>
        </div>
        <div className="certification-empty">
          <div className="certification-icon"><FileBadge size={30} strokeWidth={1.4} /></div>
          <span className="section-eyebrow">CONTINUOUS LEARNING</span>
          <h3>Always learning. Always improving.</h3>
          <p>Certifications will be added here as they are completed.</p>
          <div className="certification-note"><BookOpen size={15} /> Focused on practical skills and continuous growth</div>
        </div>
      </section>
    </Reveal>
  );
}
export default Certifications;
