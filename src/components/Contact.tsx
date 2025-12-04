import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MapPin, Phone, Linkedin, Github } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "ndagijimanarick32@gmail.com",
      link: "ndagijimanallick32@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+250 783191929",
      link: "tel:+250784677845"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Kigali, Rwanda",
      link: null
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      link: "ndagijimanarick"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      link: "https://linkedin.com"
    }
  ];

  return (
    <section id="contact" className="bg-section-bg">
      <div className="section-container">
        <h2 className="section-title text-center">Get In Touch</h2>
        <p className="section-subtitle text-center">
          Let's discuss your next project or opportunity
        </p>

        <div className="max-w-4xl mx-auto">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                      {item.link ? (
                        <a 
                          href={item.link}
                          className="text-foreground font-medium hover:text-primary transition-colors"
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

              <div className="border-t pt-8">
                <p className="text-center text-muted-foreground mb-6">
                  Connect with me on social media
                </p>
                <div className="flex gap-4 justify-center">
                  {socialLinks.map((social, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="lg"
                      asChild
                      className="gap-2"
                    >
                      <a 
                        href={social.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        <social.icon className="w-5 h-5" />
                        {social.label}
                      </a>
                    </Button>
                  ))}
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
