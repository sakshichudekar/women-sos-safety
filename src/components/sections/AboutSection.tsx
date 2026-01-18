import { Heart, Target, AlertTriangle, Sparkles } from "lucide-react";

const aboutCards = [
  {
    icon: Heart,
    title: "Our Mission",
    description:
      "To empower every woman with a reliable, discreet, and instant safety solution that provides peace of mind in any situation.",
    color: "neon-pink",
  },
  {
    icon: Target,
    title: "The Problem",
    description:
      "Women face safety concerns daily. Traditional solutions are often bulky, slow, or require phone access during emergencies.",
    color: "neon-cyan",
  },
  {
    icon: AlertTriangle,
    title: "Why It Matters",
    description:
      "Quick response time is critical. Our compact wearable ensures help is just one button press away, without needing to reach for a phone.",
    color: "neon-purple",
  },
  {
    icon: Sparkles,
    title: "Our Solution",
    description:
      "A pocket-sized IoT device combining GPS, GSM, and self-defense features in a sleek, wearable form factor.",
    color: "neon-pink",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm font-medium text-neon-cyan mb-4">
            About The Device
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Designed for </span>
            <span className="neon-text">Protection</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Understanding the critical need for women's safety, we developed a compact, 
            wearable IoT device that combines cutting-edge technology with practical functionality.
          </p>
        </div>

        {/* About Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {aboutCards.map((card, index) => (
            <div
              key={card.title}
              className="glass-card p-8 hover-lift group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-${card.color}/10 mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <card.icon className={`w-7 h-7 text-${card.color}`} />
              </div>
              <h3 className="font-display text-xl font-bold mb-3 text-foreground">
                {card.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Project Info */}
        <div className="mt-16 glass-card p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
                <span className="neon-text">College Project</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                This Women Safety IoT Device is developed as a comprehensive engineering 
                project, combining embedded systems, IoT connectivity, and user-centered 
                design principles.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The device addresses real-world safety challenges faced by women, 
                providing an innovative technological solution that's both practical 
                and accessible.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Project Type", value: "IoT Device" },
                { label: "Focus Area", value: "Women Safety" },
                { label: "Technology", value: "Embedded" },
                { label: "Design", value: "Wearable" },
              ].map((item) => (
                <div key={item.label} className="text-center p-4 rounded-xl bg-muted/50">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                    {item.label}
                  </div>
                  <div className="font-display font-bold text-foreground">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
