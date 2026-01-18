import { 
  AlertCircle, 
  MapPin, 
  Phone, 
  Volume2, 
  Zap, 
  Weight 
} from "lucide-react";

const features = [
  {
    icon: AlertCircle,
    title: "Panic Button",
    description: "One-touch emergency activation sends instant alerts to pre-configured contacts and authorities.",
    color: "neon-pink",
    glowClass: "glow-pink",
  },
  {
    icon: MapPin,
    title: "Real-time GPS",
    description: "Precise location tracking with continuous updates sent during emergencies for accurate rescue coordination.",
    color: "neon-cyan",
    glowClass: "glow-cyan",
  },
  {
    icon: Phone,
    title: "GSM Alert System",
    description: "Automatic SMS with location details sent to emergency contacts and authorities immediately upon activation.",
    color: "neon-purple",
    glowClass: "glow-purple",
  },
  {
    icon: Volume2,
    title: "Loud Buzzer",
    description: "High-decibel alarm to attract attention and deter attackers, audible from significant distances.",
    color: "neon-pink",
    glowClass: "glow-pink",
  },
  {
    icon: Zap,
    title: "Self-Defense",
    description: "Integrated high-voltage safety mechanism provides additional protection when physical defense is needed.",
    color: "neon-cyan",
    glowClass: "glow-cyan",
  },
  {
    icon: Weight,
    title: "Portable Design",
    description: "Lightweight, compact form factor easily attaches to clothing, bags, or worn as an accessory.",
    color: "neon-purple",
    glowClass: "glow-purple",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="section-padding relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-neon-pink/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm font-medium text-neon-pink mb-4">
            Key Features
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Advanced </span>
            <span className="neon-text">Safety Features</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every feature is designed with one goal: ensuring your safety 
            with instant, reliable, and comprehensive protection.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="glass-card p-8 hover-lift group relative overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Hover glow effect */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-${feature.color}/5`}
              />

              <div className="relative z-10">
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-${feature.color}/10 mb-6 group-hover:${feature.glowClass} transition-all duration-300`}
                >
                  <feature.icon className={`w-8 h-8 text-${feature.color}`} />
                </div>

                <h3 className="font-display text-xl font-bold mb-3 text-foreground group-hover:text-neon-pink transition-colors duration-300">
                  {feature.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Corner accent */}
              <div
                className={`absolute top-0 right-0 w-20 h-20 bg-${feature.color}/10 rounded-bl-full opacity-50`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
