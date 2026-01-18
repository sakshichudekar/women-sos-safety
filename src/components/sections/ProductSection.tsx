import { useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";

import deviceMain from "@/assets/device-main.png";
import deviceHand from "@/assets/device-hand.png";
import deviceWearable from "@/assets/device-wearable.png";

interface ProductImage {
  id: number;
  title: string;
  description: string;
  src: string;
}

const productImages: ProductImage[] = [
  {
    id: 1,
    title: "Device Overview",
    description: "Compact, sleek design fits in any pocket or attaches to clothing",
    src: deviceMain,
  },
  {
    id: 2,
    title: "Size Reference",
    description: "Small enough to hold in palm, lightweight for everyday carry",
    src: deviceHand,
  },
  {
    id: 3,
    title: "Wearable Design",
    description: "Clip-on design allows attachment to bags, belts, or worn as pendant",
    src: deviceWearable,
  },
];

export function ProductSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextImage = () => {
    setActiveIndex((prev) => (prev + 1) % productImages.length);
  };

  const prevImage = () => {
    setActiveIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  return (
    <section id="product" className="section-padding relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm font-medium text-neon-pink mb-4">
            Product Showcase
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">See the </span>
            <span className="neon-text">Device</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A sleek, compact IoT device designed to blend seamlessly into your daily life
            while providing powerful protection.
          </p>
        </div>

        {/* Main Product Showcase */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Carousel */}
          <div className="relative">
            {/* Main Image Container */}
            <div className="relative aspect-square rounded-3xl glass-card overflow-hidden">
              <img
                src={productImages[activeIndex].src}
                alt={productImages[activeIndex].title}
                className="w-full h-full object-cover transition-all duration-500"
              />

              {/* Image overlay with title */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background/90 to-transparent">
                <h4 className="font-display font-bold text-lg text-foreground">
                  {productImages[activeIndex].title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {productImages[activeIndex].description}
                </p>
              </div>

              {/* Expand button */}
              <button className="absolute top-4 right-4 p-2 rounded-lg glass-card hover:glow-pink transition-all duration-300">
                <Maximize2 className="w-5 h-5 text-foreground" />
              </button>

              {/* Navigation arrows */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full glass-card hover:glow-cyan transition-all duration-300"
              >
                <ChevronLeft className="w-6 h-6 text-foreground" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full glass-card hover:glow-cyan transition-all duration-300"
              >
                <ChevronRight className="w-6 h-6 text-foreground" />
              </button>
            </div>

            {/* Thumbnail Navigation */}
            <div className="flex justify-center gap-4 mt-6">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                    index === activeIndex
                      ? "border-neon-pink glow-pink"
                      : "border-glass-border hover:border-muted-foreground"
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div>
            <h3 className="font-display text-2xl md:text-3xl font-bold mb-6">
              <span className="text-foreground">Compact </span>
              <span className="neon-text">Protection</span>
            </h3>

            <div className="space-y-6">
              {/* Specs */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Size", value: "Pocket-sized" },
                  { label: "Weight", value: "< 50g" },
                  { label: "Battery", value: "24+ hours" },
                  { label: "Charge", value: "USB-C" },
                ].map((spec) => (
                  <div
                    key={spec.label}
                    className="glass-card p-4 text-center hover-lift"
                  >
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                      {spec.label}
                    </div>
                    <div className="font-display font-bold text-lg text-foreground">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Key Points */}
              <div className="glass-card p-6">
                <h4 className="font-display font-bold text-lg mb-4 text-foreground">
                  Design Highlights
                </h4>
                <ul className="space-y-3">
                  {[
                    "Discreet design blends with everyday accessories",
                    "Water-resistant casing for all-weather use",
                    "One-button activation for stress-free operation",
                    "LED indicators for battery and connection status",
                    "Durable build for long-term reliability",
                  ].map((point, index) => (
                    <li key={index} className="flex items-start gap-3 text-muted-foreground">
                      <span className="w-2 h-2 rounded-full bg-neon-pink mt-2 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button variant="neon" size="lg" className="w-full">
                Learn More About the Device
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
