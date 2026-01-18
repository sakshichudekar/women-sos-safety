import { Shield, Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-glass-border py-12 px-4">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-neon-pink" />
            <span className="font-display font-bold text-lg">
              <span className="text-foreground">SAFE</span>
              <span className="neon-text">GUARD</span>
            </span>
          </div>

          {/* Center text */}
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            
          </div>

          {/* Copyright */}
          <div className="text-sm text-muted-foreground">
            © {currentYear} Women Safety IoT Device. All rights reserved.
          </div>
        </div>

        {/* Bottom links */}
        <div className="flex flex-wrap justify-center gap-6 mt-8 pt-8 border-t border-glass-border">
          {["Home", "About", "Features", "Technology", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Project credit */}
        <div className="text-center mt-8">
          <p className="text-xs text-muted-foreground">
            website made by sakshi chudekar
          </p>
        </div>
      </div>
    </footer>
  );
}
