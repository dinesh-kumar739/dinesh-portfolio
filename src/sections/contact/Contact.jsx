import { Mail, Phone, MapPin, ArrowUpRight, Send } from "lucide-react";
import { portfolio } from "../../data/portfolio";
import Reveal from "../../components/animations/Reveal";

function Contact() {
  return (
    <Reveal direction="up">
      <section className="page-section contact-section" id="contact">
        <div className="section-heading">
          <span className="section-eyebrow">LET'S CONNECT</span>
          <h2 className="section-title">Have a project in mind?</h2>
          <p className="section-description">I'm open to entry-level software development opportunities, collaborations and meaningful conversations.</p>
        </div>
        <div className="contact-panel">
          <div className="contact-main">
            <span className="eyebrow">GET IN TOUCH</span>
            <h3>Let's create something<br /><em>meaningful together.</em></h3>
            <p>Have an opportunity or an idea you'd like to discuss? Feel free to reach out.</p>
            <a href={`mailto:${portfolio.contact.email}`} className="primary-button">Send an Email <Send size={16} /></a>
          </div>
          <div className="contact-details">
            <a href={`mailto:${portfolio.contact.email}`} className="contact-detail">
              <span><Mail size={18} /></span>
              <div><small>EMAIL</small><strong>{portfolio.contact.email}</strong></div>
              <ArrowUpRight size={16} />
            </a>
            <a href={`tel:+91${portfolio.contact.phone}`} className="contact-detail">
              <span><Phone size={18} /></span>
              <div><small>PHONE</small><strong>+91 {portfolio.contact.phone}</strong></div>
              <ArrowUpRight size={16} />
            </a>
            <div className="contact-detail">
              <span><MapPin size={18} /></span>
              <div><small>LOCATION</small><strong>{portfolio.location}</strong></div>
            </div>
          </div>
        </div>
        <div className="contact-bottom">
          <span><span className="availability-dot" /> {portfolio.contact.availability}</span>
          <span>Based in India · Open to opportunities</span>
        </div>
      </section>
    </Reveal>
  );
}
export default Contact;
