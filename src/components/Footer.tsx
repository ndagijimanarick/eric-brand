const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="section-container py-8">
        <div className="text-center space-y-2">
          <p className="text-sm italic text-muted-foreground max-w-2xl mx-auto">
            Connecting telecommunications, financial data, software, and engineering technologies to create practical and innovative solutions.
          </p>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Eric Ndagijimana. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
