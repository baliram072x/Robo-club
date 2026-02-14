import { Mail, Instagram, Linkedin, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-background border-t border-border py-12 md:py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <h3 className="font-display text-lg font-bold tracking-hero text-foreground mb-2">
            ROBO<span className="text-primary">CLUB</span>
          </h3>
          <p className="font-body text-sm text-muted-foreground">
            Building tomorrow's technology today.
          </p>
        </div>

        <div className="flex gap-6">
          {[
            { icon: Mail, href: "mailto:roboclub@college.edu" },
            { icon: Instagram, href: "#" },
            { icon: Linkedin, href: "#" },
            { icon: Github, href: "#" },
          ].map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              className="text-muted-foreground hover:text-primary transition-colors duration-300"
              aria-label="Social link"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>

        <p className="font-body text-xs text-muted-foreground tracking-wider">
          © 2026 ROBO CLUB. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
