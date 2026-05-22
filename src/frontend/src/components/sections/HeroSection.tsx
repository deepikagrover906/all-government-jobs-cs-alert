import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

export function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="hero" className="relative overflow-hidden">
      {/* Hero Image with Overlay */}
      <div className="relative h-[600px] md:h-[700px]">
        <img
          src="/assets/generated/mechseals-hero.dim_1600x700.png"
          alt="Industrial Mechanical Seals"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50" />

        {/* Hero Content */}
        <div className="relative container h-full flex items-center">
          <div className="max-w-2xl text-white animate-fade-in">
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Precision Mechanical Seals for Industrial Excellence
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white/90 leading-relaxed">
              Engineered for reliability, designed for performance. Discover our
              comprehensive range of mechanical sealing solutions for demanding
              industrial applications.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={scrollToContact}
                className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8"
              >
                Contact Our BDM
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  const element = document.getElementById("products");
                  if (element) {
                    element.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }
                }}
                className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-sm text-lg px-8"
              >
                Explore Products
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
