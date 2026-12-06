import { Award, Trophy, Code2 } from "lucide-react";
import { achievementsData } from "../../data/portfolio";
import Reveal from "../../components/animations/Reveal";

const icons = [Code2, Award, Trophy];

function Achievements() {
  return (
    <Reveal direction="up">
      <section className="page-section achievements-section" id="achievements">
        <div className="section-heading">
          <span className="section-eyebrow">MILESTONES & RECOGNITION</span>
          <h2 className="section-title">Progress Worth Celebrating.</h2>
          <p className="section-description">Consistent effort, curiosity and a commitment to getting better with every challenge.</p>
        </div>
        <div className="achievement-grid">
          {achievementsData.map((item, index) => {
            const Icon = icons[index] || Award;
            return (
              <article className="achievement-card" key={item.label}>
                <div className="achievement-topline">
                  <span className="achievement-index">MILESTONE / 0{index + 1}</span>
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <strong className="achievement-value">{item.value}</strong>
                <h3>{item.label}</h3>
                <p>{item.description}</p>
                <span className="achievement-bottom-line" />
              </article>
            );
          })}
        </div>
      </section>
    </Reveal>
  );
}
export default Achievements;
