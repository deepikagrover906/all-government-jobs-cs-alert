import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

export function ContactBDMSection() {
  const contactMethods = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91 98765 43210",
      href: "tel:+919876543210",
    },
    {
      icon: Mail,
      label: "Email",
      value: "deepika.bdm@mechsealspro.com",
      href: "mailto:deepika.bdm@mechsealspro.com",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Mumbai, Maharashtra, India",
      href: null,
    },
    {
      icon: Clock,
      label: "Availability",
      value: "Mon-Fri, 9:00 AM - 6:00 PM IST",
      href: null,
    },
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-primary">
            Get in Touch
          </h2>
          <p className="text-lg text-muted-foreground">
            Have questions about our products or need a custom sealing solution?
            Contact our Business Development Manager for expert guidance.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden shadow-industrial">
            <CardHeader className="bg-gradient-to-r from-accent/10 to-secondary/10 border-b">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <Avatar className="h-24 w-24 border-4 border-background shadow-lg">
                  <AvatarFallback className="bg-accent text-accent-foreground text-2xl font-bold">
                    DK
                  </AvatarFallback>
                </Avatar>
                <div className="text-center md:text-left">
                  <CardTitle className="font-display text-2xl mb-2">
                    Deepika Kumar
                  </CardTitle>
                  <CardDescription className="text-base">
                    Business Development Manager (BDM)
                  </CardDescription>
                  <p className="text-sm text-muted-foreground mt-2">
                    Specializing in industrial sealing solutions and technical
                    consultation
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <p className="text-center text-muted-foreground mb-8 text-lg">
                Contact Deepika for product inquiries, technical specifications,
                custom solutions, or to discuss your specific sealing
                requirements.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {contactMethods.map((method) => (
                  <div
                    key={method.label}
                    className="flex items-start gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex-shrink-0">
                      <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                        <method.icon className="h-5 w-5 text-accent" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-muted-foreground mb-1">
                        {method.label}
                      </p>
                      {method.href ? (
                        <a
                          href={method.href}
                          className="text-foreground hover:text-accent transition-colors font-medium break-all"
                        >
                          {method.value}
                        </a>
                      ) : (
                        <p className="text-foreground font-medium">
                          {method.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  asChild
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  <a href="mailto:deepika.bdm@mechsealspro.com">
                    <Mail className="mr-2 h-5 w-5" />
                    Send Email
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="tel:+919876543210">
                    <Phone className="mr-2 h-5 w-5" />
                    Call Now
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
