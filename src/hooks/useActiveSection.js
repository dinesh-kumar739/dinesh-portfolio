import { useEffect, useState } from "react";
import { navigationData } from "../data/portfolio";

export default function useActiveSection() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = navigationData
      .map(item => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible[0]) setActiveSection(visible[0].target.id);
    }, {
      rootMargin: "-25% 0px -55% 0px",
      threshold: [0, 0.1, 0.25, 0.5, 0.75]
    });

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return activeSection;
}
