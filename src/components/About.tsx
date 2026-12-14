import { Network, BarChart3, Code2, ShieldCheck } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Network,
      title: "Telecommunications & Networking",
      description:
        "Network troubleshooting, router configuration, Cisco networking, and Cambium / RADWIN JET wireless systems.",
    },
    {
      icon: BarChart3,
      title: "Financial Data Analytics",
      description:
        "Collecting, cleaning, merging, and analyzing corporate & market data from S&P Capital IQ, Orbis, and LSEG (Refinitiv).",
    },
    {
      icon: Code2,
      title: "Software & IT Infrastructure",
      description:
        "Building applications and automation with Python, JavaScript, Java, C++, Django, React, Linux, and Docker.",
    },
    {
      icon: ShieldCheck,
      title: "Electronic Security Systems",
      description:
        "Deploying and maintaining CCTV (Hikvision), firefighting & fire alarm systems, boom barriers, turnstiles, and access control.",
    },
  ];

  return (
    <section id="about" className="bg-section-bg">
      <div className="section-container">
        <h2 className="section-title text-center">About Me</h2>
        <p className="section-subtitle text-center">
          Technology · Data · Telecommunications
        </p>

        <div className="max-w-3xl mx-auto mb-16 space-y-5 bg-card p-8 rounded-xl shadow-sm border border-border">
          <p className="text-lg text-foreground/85 leading-relaxed">
            I am <strong>Eric Ndagijimana</strong>, a Computer Science graduate with experience in
            telecommunications, network engineering, financial data analytics, software development,
            IT infrastructure, and electronic security systems.
          </p>
          <p className="text-lg text-foreground/85 leading-relaxed">
            I worked at <strong>Computer Bytes</strong>, an <strong>MTN</strong> subcontractor, where
            I gained practical experience in network troubleshooting, router configuration, and wireless
            radio systems including Cambium Networks and RADWIN JET.
          </p>
          <p className="text-lg text-foreground/85 leading-relaxed">
            I use <strong>S&amp;P Capital IQ</strong>, <strong>Orbis</strong>, and{" "}
            <strong>LSEG (Refinitiv)</strong> to collect corporate and financial data, and{" "}
            <strong>Python</strong> to extract, clean, process, merge, and analyze datasets for
            academic research—alongside hands-on experience in CCTV, firefighting systems, boom
            barriers, full-height turnstiles, and electronic access control systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-card p-7 rounded-xl shadow-md border border-border card-interactive text-center"
            >
              <div className="w-14 h-14 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
