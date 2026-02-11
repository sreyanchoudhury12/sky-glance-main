import { Github, Twitter, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="glass-card border-t border-border/50 mt-12">
      <div className="container mx-auto px-4 py-8 text-center">
        <h2 className="brand-text text-2xl font-bold">मौसम</h2>
        <p className="text-muted-foreground text-sm mt-2">
          Modern weather updates at your fingertips.
        </p>
        <div className="flex justify-center gap-4 mt-4">
          {[Github, Twitter, Instagram].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="p-2 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
        <p className="text-muted-foreground/50 text-xs mt-6">
          © 2026 मौसम. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
