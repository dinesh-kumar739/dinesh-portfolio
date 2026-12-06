import { ArrowDownRight, ArrowUpRight, Code2 } from "lucide-react";
import profileImage from "../../assets/dinesh.jpg";
import { portfolio } from "../../data/portfolio";

function Hero() {
  return (
    <section className="hero-section page-section" id="home">
      <div className="hero-content">
        <div className="hero-availability"><span className="availability-dot" />{portfolio.contact.availability.toUpperCase()}</div>
        <p className="hero-intro">Hello, I'm</p>
        <h1 className="hero-title">{portfolio.firstName}<span>{portfolio.lastName}.</span></h1>
        <h2 className="hero-role">{portfolio.role}</h2>
        <p className="hero-description">{portfolio.introduction} Currently pursuing {portfolio.education.degree} in {portfolio.education.branch}.</p>
        <div className="hero-tech">
          <Code2 size={16} /><span>React.js</span><i /><span>Node.js</span><i /><span>MongoDB</span><i /><span>C++</span>
        </div>
        <div className="hero-actions">
          <a href="#projects" className="primary-button">Explore My Work <ArrowUpRight size={17} /></a>
          <a href="#contact" className="secondary-button">Let's Connect <ArrowDownRight size={17} /></a>
        </div>
        <div className="hero-scroll"><span className="scroll-line" />SCROLL TO EXPLORE</div>
      </div>
      <div className="hero-visual">
        <div className="hero-image-glow" />
        <div className="hero-image-frame"><img src={profileImage} alt={portfolio.name} /></div>
        <div className="hero-decoration decoration-one" />
        <div className="hero-decoration decoration-two" />
      </div>
    </section>
  );
}
export default Hero;
