import { Cpu, Radio, MapPin, Volume2, Zap, Battery } from "lucide-react";

const technologies = [
  {
    icon: Cpu,
    name: "ESP32",
    category: "Microcontroller",
    description: "Dual-core processor with integrated WiFi and Bluetooth for reliable IoT connectivity.",
    specs: ["240 MHz", "WiFi + BLE", "Low Power"],
  },
  {
    icon: Radio,
    name: "GSM Module",
    category: "Communication",
    description: "SIM800L or similar module for cellular connectivity and SMS transmission.",
    specs: ["2G/3G", "SMS Capable", "Global Coverage"],
  },
  {
    icon: MapPin,
    name: "GPS Module",
    category: "Location",
    description: "NEO-6M GPS receiver for accurate real-time positioning and tracking.",
    specs: ["±2.5m Accuracy", "Fast Lock", "Low Power"],
  },
  {
    icon: Volume2,
    name: "Piezo Buzzer",
    category: "Alert",
    description: "High-decibel sound output for emergency attention and deterrence.",
    specs: ["100+ dB", "Continuous", "Low Current"],
  },
  {
    icon: Zap,
    name: "Defense Unit",
    category: "Protection",
    description: "High-voltage safety mechanism for self-defense capabilities.",
    specs: ["Safe Design", "Controlled Output", "Emergency Use"],
  },
  {
    icon: Battery,
    name: "Li-Po Battery",
    category: "Power",
    description: "Rechargeable lithium polymer battery for extended operation time.",
    specs: ["2000+ mAh", "USB Charge", "Long Life"],
  },
];

export function TechnologySection() {
  return (
    <section id="technology" className="section-padding relative overflow-hidden">
      {/* Tech grid background */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--neon-cyan)) 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm font-medium text-neon-cyan mb-4">
            Technology Stack
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Powered by </span>
            <span className="neon-text">Advanced Tech</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Carefully selected components working together to deliver reliable, 
            instant protection when you need it most.
          </p>
        </div>

        {/* Technology Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((tech, index) => (
            <div
              key={tech.name}
              className="glass-card p-6 hover-lift group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-neon-cyan/10 flex items-center justify-center group-hover:glow-cyan transition-all duration-300">
                  <tech.icon className="w-7 h-7 text-neon-cyan" />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-neon-pink uppercase tracking-wider mb-1">
                    {tech.category}
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">
                    {tech.name}
                  </h3>
                </div>
              </div>

              <p className="text-muted-foreground text-sm mt-4 mb-4 leading-relaxed">
                {tech.description}
              </p>

              {/* Specs */}
              <div className="flex flex-wrap gap-2">
                {tech.specs.map((spec) => (
                  <span
                    key={spec}
                    className="px-3 py-1 text-xs rounded-full bg-muted/50 text-muted-foreground"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Architecture Overview */}
        <div className="mt-16 glass-card p-8 md:p-12">
          <h3 className="font-display text-2xl font-bold text-center mb-8">
            <span className="neon-text">System Architecture</span>
          </h3>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6 rounded-xl bg-muted/30">
              <div className="font-display text-lg font-bold text-neon-pink mb-2">
                Input Layer
              </div>
              <p className="text-sm text-muted-foreground">
                Panic button, power management, user interface
              </p>
            </div>
            <div className="p-6 rounded-xl bg-muted/30 relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-0.5 bg-gradient-to-r from-neon-pink to-neon-purple hidden md:block -translate-x-full" />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-0.5 bg-gradient-to-r from-neon-purple to-neon-cyan hidden md:block translate-x-full" />
              <div className="font-display text-lg font-bold text-neon-purple mb-2">
                Processing
              </div>
              <p className="text-sm text-muted-foreground">
                ESP32 core, data processing, communication protocols
              </p>
            </div>
            <div className="p-6 rounded-xl bg-muted/30">
              <div className="font-display text-lg font-bold text-neon-cyan mb-2">
                Output Layer
              </div>
              <p className="text-sm text-muted-foreground">
                GSM alerts, GPS tracking, buzzer, defense mechanism
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
