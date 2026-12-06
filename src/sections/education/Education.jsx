
import { MapPin, CalendarDays } from "lucide-react";
import { educationData } from "../../data/portfolio";
import Reveal from "../../components/animations/Reveal";

import schoolImage from "../../assets/school.webp";
import skitmImage from "../../assets/skitm.jpeg";

function Education() {
  return (
    <Reveal direction="up">
      <section className="page-section" id="education">
        <div className="section-heading">
          <span className="section-eyebrow">ACADEMIC BACKGROUND</span>
          <h2 className="section-title">Education</h2>
          <p className="section-description">
            My academic journey and educational foundation.
          </p>
        </div>

        <div className="education-list">
          {educationData.map((item, index) => {
            const isCollege = index === 0;
            const image = isCollege ? skitmImage : schoolImage;

            return (
              <article className="education-card education-card-media" key={item.level}>
                <div className="education-image-wrapper">
                  <img
                    src={image}
                    alt={`${item.institute} campus`}
                    className="education-image"
                    loading="lazy"
                  />
                </div>

                <div className="education-content">
                  <div className="education-date">
                    <CalendarDays size={14} />
                    <span>{item.duration}</span>
                  </div>

                  <span className="section-eyebrow">
                    {index === 0 ? "CURRENT EDUCATION" : "COMPLETED"}
                  </span>

                  <h3>{item.level}</h3>
                  <p>{item.field}</p>

                  <p className="education-institute">
                    <strong>{item.institute}</strong>
                  </p>

                  <p className="education-location">
                    <MapPin size={14} />
                    <span>{item.location}</span>
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </Reveal>
  );
}

export default Education;
