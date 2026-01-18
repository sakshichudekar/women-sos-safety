import { Hand, Wifi, Bell, MapPin, Shield } from "lucide-react";

const steps = [
  {
    icon: Hand,
    step: "01",
    title: "Press Panic Button",
    description: "Single button press activates the emergency response system instantly.",
  },
  {
    icon: Wifi,
    step: "02",
    title: "Device Connects",
    description: "ESP32 processor activates GSM and GPS modules for immediate communication.",
  },
  {
    icon: MapPin,
    step: "03",
    title: "Location Captured",
    description: "GPS module captures precise coordinates of your current location.",
  },
  {
    icon: Bell,
    step: "04",
    title: "Alerts Triggered",
    description: "SMS alerts with location sent to emergency contacts, buzzer activates.",
  },
  {
    icon: Shield,
    step: "05",
    title: "Help Arrives",
    description: "Continuous tracking ensures responders can locate you accurately.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="section-padding relative">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm font-medium text-neon-purple mb-4">
            How It Works
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Simple, </span>
            <span className="neon-text">Effective Process</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From activation to rescue, every step is optimized for speed and reliability.
          </p>
        </div>

        {/* Steps Flow */}
        <div className="relative">
          {/* Connection line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan -translate-y-1/2 opacity-30" />

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <div
                key={step.step}
                className="relative flex flex-col items-center text-center group"
              >
                {/* Step number badge */}
                <div className="absolute -top-4 font-display text-6xl font-bold text-muted/30 group-hover:text-neon-pink/20 transition-colors duration-300">
                  {step.step}
                </div>

                {/* Icon circle */}
                <div className="relative z-10 w-20 h-20 rounded-full glass-card flex items-center justify-center mb-6 group-hover:glow-pink transition-all duration-300">
                  <step.icon className="w-8 h-8 text-neon-cyan group-hover:text-neon-pink transition-colors duration-300" />
                </div>

                {/* Arrow connector - mobile/tablet */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden absolute -bottom-4 left-1/2 -translate-x-1/2">
                    <div className="w-0.5 h-8 bg-gradient-to-b from-neon-pink to-transparent" />
                  </div>
                )}

                <h3 className="font-display text-lg font-bold mb-2 text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-[200px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Response Time Highlight */}
        <div className="mt-20 glass-card p-8 md:p-12 text-center">
          <div className="font-display text-5xl md:text-7xl font-bold neon-text text-glow mb-4">
            &lt; 3 Seconds
          </div>
          <p className="text-xl text-muted-foreground">
            From button press to alert delivery
          </p>
        </div>
      </div>
    </section>
  );
}
