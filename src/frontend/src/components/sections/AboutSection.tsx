import { CheckCircle2 } from "lucide-react";

export function AboutSection() {
  const highlights = [
    "Over 25 years of engineering excellence in mechanical sealing",
    "ISO 9001:2015 certified manufacturing facilities",
    "Comprehensive technical support and training programs",
    "Custom sealing solutions for unique applications",
    "Rapid prototyping and short lead times",
    "Global distribution network with local expertise",
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-primary">
              About MechSeals Pro
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              We are a leading manufacturer and supplier of high-performance
              mechanical seals, serving industries worldwide with innovative
              sealing solutions that enhance operational efficiency and
              reliability.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our commitment to quality, innovation, and customer satisfaction
              has made us a trusted partner for companies seeking dependable
              sealing solutions for their critical applications.
            </p>
            <div className="space-y-3">
              {highlights.map((highlight) => (
                <div key={highlight} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-lg overflow-hidden shadow-industrial">
              <img
                src="/assets/generated/mechseal-category-1.dim_800x600.png"
                alt="About MechSeals Pro"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/10 rounded-lg -z-10" />
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-secondary/10 rounded-lg -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
