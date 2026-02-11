import { useState } from "react";
import { Search, Home, CalendarDays, Info } from "lucide-react";

const Header = () => {
  const [activeLink, setActiveLink] = useState("Home");
  const links = [
    { name: "Home", icon: Home },
    { name: "Forecast", icon: CalendarDays },
    { name: "About", icon: Info },
  ];

  return (
    <header className="glass-card sticky top-0 z-50 border-b border-border/50">
      <div className="container mx-auto flex items-center justify-between px-4 py-3 md:px-6">
        <h1 className="brand-text text-3xl md:text-4xl font-bold leading-none">
          मौसम
        </h1>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <button
              key={link.name}
              onClick={() => setActiveLink(link.name)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeLink === link.name
                  ? "bg-primary/20 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              <link.icon size={16} />
              {link.name}
            </button>
          ))}
        </nav>

        {/* Mobile nav */}
        <nav className="flex md:hidden items-center gap-1">
          {links.map((link) => (
            <button
              key={link.name}
              onClick={() => setActiveLink(link.name)}
              className={`p-2 rounded-lg transition-all duration-300 ${
                activeLink === link.name
                  ? "bg-primary/20 text-primary"
                  : "text-muted-foreground"
              }`}
            >
              <link.icon size={18} />
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
