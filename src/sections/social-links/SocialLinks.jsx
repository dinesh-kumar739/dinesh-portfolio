
import { ArrowUpRight, Link2 } from "lucide-react";
import { socialLinks } from "../../data/portfolio";
import Reveal from "../../components/animations/Reveal";

function SocialLinks() {
  return (
    <Reveal direction="up">
      <section className="page-section" id="social-links">
        <div className="section-heading">
          <span className="section-eyebrow">FIND ME ONLINE</span>
          <h2 className="section-title">Social Links</h2>
          <p className="section-description">
            Connect with me and explore my work, coding profiles
            and professional journey.
          </p>
        </div>

        <div className="social-grid">
          {socialLinks.map((item) => (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-card"
              key={item.name}
              aria-label={`Visit my ${item.name} profile`}
            >
              <div className="social-card-icon">
                <Link2 size={19} />
              </div>

              <div className="social-card-content">
                <span className="social-card-type">{item.type}</span>
                <h3>{item.name}</h3>
                <p>{item.value}</p>
              </div>

              <ArrowUpRight className="social-arrow" size={18} />
            </a>
          ))}
        </div>
      </section>
    </Reveal>
  );
}

export default SocialLinks;
