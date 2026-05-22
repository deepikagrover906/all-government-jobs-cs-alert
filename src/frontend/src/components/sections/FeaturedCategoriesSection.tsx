import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

export function FeaturedCategoriesSection() {
  const categories = [
    {
      title: "Single Spring Seals",
      description:
        "Versatile and reliable sealing solutions for general industrial applications with excellent performance characteristics.",
      image: "/assets/generated/mechseal-category-1.dim_800x600.png",
    },
    {
      title: "Cartridge Seals",
      description:
        "Pre-assembled, easy-to-install sealing systems that reduce installation time and minimize maintenance errors.",
      image: "/assets/generated/mechseal-category-2.dim_800x600.png",
    },
    {
      title: "High-Pressure Seals",
      description:
        "Engineered for extreme conditions, delivering superior performance in high-pressure and high-temperature environments.",
      image: "/assets/generated/mechseal-category-3.dim_800x600.png",
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="products" className="py-20 bg-muted/30">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-primary">
            Featured Product Categories
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore our comprehensive range of mechanical sealing solutions
            designed for diverse industrial applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {categories.map((category) => (
            <Card
              key={category.title}
              className="overflow-hidden hover:shadow-industrial transition-shadow group"
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="font-display text-xl">
                  {category.title}
                </CardTitle>
                <CardDescription className="text-base">
                  {category.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  type="button"
                  variant="outline"
                  onClick={scrollToContact}
                  className="w-full group/btn"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            type="button"
            size="lg"
            onClick={scrollToContact}
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            Request Product Catalog
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
