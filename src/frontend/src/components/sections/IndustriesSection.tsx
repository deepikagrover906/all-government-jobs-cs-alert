import { Beaker, Droplets, Factory, Flame, Wheat, Zap } from "lucide-react";

export function IndustriesSection() {
  const industries = [
    {
      icon: Droplets,
      title: "Oil & Gas",
      description:
        "Reliable sealing solutions for upstream, midstream, and downstream operations.",
    },
    {
      icon: Beaker,
      title: "Chemical Processing",
      description:
        "Corrosion-resistant seals for handling aggressive chemicals and solvents.",
    },
    {
      icon: Factory,
      title: "Water Treatment",
      description:
        "Durable seals for municipal and industrial water treatment facilities.",
    },
    {
      icon: Zap,
      title: "Power Generation",
      description:
        "High-performance seals for thermal, nuclear, and renewable energy plants.",
    },
    {
      icon: Wheat,
      title: "Food & Beverage",
      description:
        "Hygienic sealing solutions meeting strict food safety standards.",
    },
    {
      icon: Flame,
      title: "Petrochemical",
      description:
        "Specialized seals for refining and petrochemical processing applications.",
    },
  ];

  return (
    <section id="industries" className="py-20 bg-background">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-primary">
            Industries We Serve
          </h2>
          <p className="text-lg text-muted-foreground">
            Our mechanical seals are trusted across diverse industrial sectors
            worldwide, delivering reliable performance in the most challenging
            environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry) => (
            <div
              key={industry.title}
              className="flex gap-4 p-6 rounded-lg bg-card border hover:border-accent/50 hover:shadow-industrial transition-all group"
            >
              <div className="flex-shrink-0">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <industry.icon className="h-6 w-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold mb-2">
                  {industry.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {industry.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
