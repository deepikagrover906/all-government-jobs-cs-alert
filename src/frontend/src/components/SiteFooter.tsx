import { Heart } from "lucide-react";
import { SiFacebook, SiLinkedin, SiX } from "react-icons/si";

export function SiteFooter() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const footerLinks = [
    { label: "Home", id: "hero" },
    { label: "Products", id: "products" },
    { label: "Industries", id: "industries" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ];

  const socialLinks = [
    {
      href: "https://linkedin.com",
      label: "LinkedIn",
      icon: <SiLinkedin className="h-5 w-5" />,
    },
    {
      href: "https://x.com",
      label: "X (Twitter)",
      icon: <SiX className="h-5 w-5" />,
    },
    {
      href: "https://facebook.com",
      label: "Facebook",
      icon: <SiFacebook className="h-5 w-5" />,
    },
  ];

  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/generated/mechseals-logo.dim_512x512.png"
                alt="Mechanical Seals Logo"
                className="h-10 w-10 object-contain"
              />
              <span className="font-display text-xl font-bold text-primary">
                MechSeals Pro
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Leading provider of high-performance mechanical seals for
              industrial applications worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold mb-4">Connect With Us</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-accent transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-1 flex-wrap">
            &copy; {new Date().getFullYear()}. Built with{" "}
            <Heart className="h-4 w-4 text-accent inline" /> using{" "}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
