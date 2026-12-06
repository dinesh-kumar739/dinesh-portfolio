import {
  House, UserRound, Code2, FolderKanban, Terminal, Trophy,
  GraduationCap, FileBadge, Share2, Mail, FileText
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

function Sidebar({ activeSection = "home" }) {
  return (
    <aside className="desktop-sidebar">
      <a href="#home" className="sidebar-brand" aria-label="Dinesh home">DK</a>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigationData.map(item => {
          const Icon = iconMap[item.icon] || Code2;
          return (
            <a
              href={`#${item.id}`}
              key={item.id}
              className={`sidebar-link ${activeSection === item.id ? "active" : ""}`}
              aria-label={item.label}
              aria-current={activeSection === item.id ? "location" : undefined}
            >
              <Icon size={19} strokeWidth={1.7} />
              <span className="sidebar-tooltip">{item.label}</span>
            </a>
          );
        })}
      </nav>
      <div className="sidebar-bottom"><Code2 size={18} /></div>
    </aside>
  );
}
export default Sidebar;
