import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MapPin, Phone, Github } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "ndagijimanarick32@gmail.com",
      link: "mailto:ndagijimanarick32@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+250 783191929",
      link: "tel:+250783191929",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Kigali, Rwanda",
      link: null,
    },
  ];

  return (
    <section id="contact" className="bg-section-bg">
      <div className="section-container">
        <h2 className="section-title text-center">Let&apos;s Connect</h2>
        <p className="section-subtitle text-center">
          Open to employment, research collaborations, internships, and professional opportunities
        </p>

        <div className="max-w-4xl mx-auto">
          <Card className="border border-border shadow-lg">
            <CardContent className="p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                      {item.link ? (
                        <a
                          href={item.link}
                          className="text-foreground font-medium hover:text-primary transition-colors break-all"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-foreground font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-8">
                <p className="text-center text-muted-foreground mb-6">
                  Reach out directly by email or explore my repositories on GitHub
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Button size="lg" asChild className="gap-2">
                    <a href="mailto:ndagijimanarick32@gmail.com">
                      <Mail className="w-5 h-5" />
                      Contact Me
                    </a>
                  </Button>
                  <Button variant="outline" size="lg" asChild className="gap-2">
                    <a
                      href="https://github.com/ndagijimanarick"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-5 h-5" />
                      GitHub Profile
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
