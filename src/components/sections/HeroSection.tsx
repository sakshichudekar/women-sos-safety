import { Shield, Zap, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import deviceHero from "@/assets/device-hero.png";

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center section-padding pt-32 relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-neon-pink/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-neon-cyan/10 rounded-full blur-3xl animate-float" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--neon-cyan) / 0.3) 1px, transparent 1px),
                            linear-gradient(90deg, hsl(var(--neon-cyan) / 0.3) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium text-neon-cyan mb-6 animate-fade-in">
              <Zap className="w-4 h-4" />
              <span>IoT-Powered Protection</span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <span className="text-foreground">Compact IoT-Based</span>
              <br />
              <span className="neon-text text-glow">Women Safety</span>
              <br />
              <span className="text-foreground">Device</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Real-time protection at your fingertips. A sleek, wearable IoT device 
              designed for instant emergency response with GPS tracking, GSM alerts, 
              and self-defense mechanisms.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Button
                variant="default"
                size="lg"
                onClick={() => scrollToSection("#features")}
                className="animate-pulse-glow"
              >
                <Shield className="w-5 h-5" />
                Explore Features
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection("#contact")}
              >
                <MapPin className="w-5 h-5" />
                Get in Touch
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              {[
                { value: "< 3s", label: "Response Time" },
                { value: "24/7", label: "Protection" },
                { value: "GPS", label: "Real-time Track" },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="font-display text-2xl md:text-3xl font-bold neon-text">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual - Device Image */}
          <div className="relative flex items-center justify-center animate-scale-in" style={{ animationDelay: "0.2s" }}>
            {/* Glowing background effects */}
            <div className="absolute w-80 h-80 md:w-[500px] md:h-[500px] bg-neon-pink/20 rounded-full blur-3xl animate-pulse-glow" />
            <div className="absolute w-64 h-64 md:w-[400px] md:h-[400px] bg-neon-purple/15 rounded-full blur-3xl animate-float" />
            
            {/* Device Image */}
            <div className="relative z-10 animate-float">
              <img 
                src={deviceHero} 
                alt="SafeGuard Women Safety IoT Device" 
                className="w-full max-w-md md:max-w-lg drop-shadow-2xl"
              />
            </div>

            {/* Floating feature badges */}
            <div className="absolute top-4 right-4 md:top-16 md:right-0 glass-card px-3 py-2 rounded-lg animate-float">
              <span className="text-xs font-medium text-neon-cyan">GPS Active</span>
            </div>
            <div className="absolute bottom-16 left-0 md:bottom-24 md:left-4 glass-card px-3 py-2 rounded-lg animate-float-delayed">
              <span className="text-xs font-medium text-neon-pink">SOS Ready</span>
            </div>
            <div className="absolute top-1/2 -right-2 md:right-4 glass-card px-3 py-2 rounded-lg animate-float">
              <span className="text-xs font-medium text-neon-purple">Connected</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: "0.5s" }}>
        <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-neon-pink rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
