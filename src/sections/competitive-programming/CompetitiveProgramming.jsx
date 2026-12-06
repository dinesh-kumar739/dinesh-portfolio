import { ArrowUpRight } from "lucide-react";
import { competitiveData } from "../../data/portfolio";
import Reveal from "../../components/animations/Reveal";

function CompetitiveProgramming() {
  return (
    <Reveal direction="up">
      <section className="page-section" id="competitive-programming">
        <div className="section-heading">
          <span className="section-eyebrow">BEYOND DEVELOPMENT</span>
          <h2 className="section-title">Competitive Programming</h2>
          <p className="section-description">Consistency, logical thinking and problem-solving through competitive programming.</p>
        </div>
        <div className="competitive-grid">
          {competitiveData.map((platform, index) => (
            <article className="competitive-card" key={platform.name}>
              <span className="competitive-index">0{index + 1} / PLATFORM</span>
              <h3>{platform.name}</h3>
              <strong className="competitive-rating">{platform.rating}</strong>
              <span className="competitive-label">{platform.label}</span>
              <a href={platform.url} target="_blank" rel="noreferrer">Visit Profile <ArrowUpRight size={13} /></a>
            </article>
          ))}
        </div>
        <div className="competitive-summary">
          <div className="stat-card"><strong className="stat-value">1000+</strong><span className="stat-label">Problems Solved</span></div>
          <div className="stat-card"><strong className="stat-value">100+</strong><span className="stat-label">Contests Participated</span></div>
          <div className="stat-card"><strong className="stat-value">1st</strong><span className="stat-label">SKITM Indore Coding Contest</span></div>
        </div>
      </section>
    </Reveal>
  );
}
export default CompetitiveProgramming;
