import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer className="py-8 border-t border-border">
    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="font-display text-xs tracking-widest text-muted-foreground">
        © 2026 Himanshi Shah
      </p>
      <div className="flex gap-4">
        {[Github, Linkedin, Mail].map((Icon, i) => (
          <a
            key={i}
            href="#"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Icon size={16} />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
