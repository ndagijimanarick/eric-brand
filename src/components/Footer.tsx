const Footer = () => {
  return (
    <footer className="bg-card border-t">
      <div className="section-container py-8">
        <div className="text-center">
          <p className="text-muted-foreground mb-2">
            © {new Date().getFullYear()} Eric Ndagijimana. All rights reserved.
          </p>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
