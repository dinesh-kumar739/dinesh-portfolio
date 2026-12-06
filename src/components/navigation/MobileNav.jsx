import { useState } from "react";
import {
  House, UserRound, Code2, FolderKanban, Terminal, Trophy,
  GraduationCap, FileBadge, Share2, Mail, FileText, Menu, X
} from "lucide-react";
import { navigationData } from "../../data/portfolio";

const iconMap = {
  home: House,
  user: UserRound,
  code: Code2,
  folder: FolderKanban,
  terminal: Terminal,
  trophy: Trophy,
  graduation: GraduationCap,
  certificate: FileBadge,
  share: Share2,
  mail: Mail,
  file: FileText
};

function MobileNav({ activeSection = "home" }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="mobile-header">
        <a href="#home" onClick={() => setOpen(false)}>DK<span>.</span></a>
        <button
          type="button"
          className="mobile-menu-button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(value => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <nav className={`mobile-nav ${open ? "open" : ""}`} aria-label="Mobile navigation">
        {navigationData.map(item => {
          const Icon = iconMap[item.icon] || Code2;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              <Icon size={17} />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>
      {open && <button className="mobile-nav-backdrop" aria-label="Close navigation" onClick={() => setOpen(false)} />}
    </>
  );
}

export default MobileNav;
