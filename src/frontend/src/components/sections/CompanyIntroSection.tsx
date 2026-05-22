import { Award, Globe, Shield } from "lucide-react";

export function CompanyIntroSection() {
  const features = [
    {
      icon: Shield,
      title: "Proven Reliability",
      description:
        "Industry-leading mechanical seals tested in the most demanding environments",
    },
    {
      icon: Award,
      title: "Quality Certified",
      description:
        "ISO certified manufacturing with rigorous quality control standards",
    },
    {
      icon: Globe,
      title: "Global Support",
      description:
        "Worldwide distribution network with local technical expertise",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-primary">
            Your Trusted Partner in Sealing Solutions
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            With decades of engineering excellence, we deliver high-performance
            mechanical seals that ensure operational efficiency, reduce
            downtime, and extend equipment life across diverse industrial
            sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center p-6 rounded-lg bg-card border hover:shadow-industrial transition-shadow"
            >
              <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <feature.icon className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
