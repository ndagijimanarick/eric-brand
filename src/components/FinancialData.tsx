import { Badge } from "@/components/ui/badge";
import { Database, Workflow, CheckCircle2 } from "lucide-react";

const FinancialData = () => {
  const platforms = [
    {
      name: "S&P Capital IQ",
      application: "Corporate financial data and company information",
    },
    {
      name: "Orbis",
      application: "Company financial statements and ownership data",
    },
    {
      name: "LSEG (Refinitiv)",
      application: "Financial market and corporate financial data",
    },
    {
      name: "Python",
      application: "Data extraction, cleaning, merging, processing, and analysis",
    },
    {
      name: "Microsoft Excel",
      application: "Data organization and reporting",
    },
  ];

  const processingSkills = [
    "Data collection and extraction",
    "Data cleaning and preprocessing",
    "Handling missing values and duplicates",
    "Research data management",
    "Data collection and processing automation",
  ];

  const workflow = [
    { step: "01", title: "Collection", detail: "Data collection" },
    { step: "02", title: "Cleaning", detail: "Data cleaning" },
    { step: "03", title: "Processing", detail: "Data processing" },
    { step: "04", title: "Analysis", detail: "Data analysis" },
    { step: "05", title: "Reporting", detail: "Research reporting" },
  ];

  return (
    <section id="financial-data" className="bg-section-bg">
      <div className="section-container">
        <h2 className="section-title text-center">Financial Data Collection &amp; Analysis</h2>
        <p className="section-subtitle text-center">
          Institutional financial platforms and automated Python research workflows
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-10">
          {/* Platforms */}
          <div className="bg-card p-8 rounded-xl shadow-md border border-border card-interactive">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
                <Database className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-semibold gradient-text">Financial Data Platforms</h3>
            </div>

            <div className="space-y-4">
              {platforms.map((platform, index) => (
                <div
                  key={index}
                  className="p-3.5 rounded-lg bg-muted/50 border border-border/60"
                >
                  <p className="font-semibold text-foreground">{platform.name}</p>
                  <p className="text-sm text-muted-foreground">{platform.application}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Processing Skills */}
          <div className="bg-card p-8 rounded-xl shadow-md border border-border card-interactive flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
                  <Workflow className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-semibold gradient-text">Data Processing Skills</h3>
              </div>

              <ul className="space-y-3.5 mb-8">
                {processingSkills.map((skill, index) => (
                  <li key={index} className="flex items-start gap-3 text-foreground/85">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
              {["S&P Capital IQ", "Orbis", "LSEG Refinitiv", "Pandas", "NumPy", "Excel"].map(
                (tag, idx) => (
                  <Badge key={idx} variant="secondary" className="text-xs px-3 py-1">
                    {tag}
                  </Badge>
                )
              )}
            </div>
          </div>
        </div>

        {/* Workflow Pipeline */}
        <div className="max-w-5xl mx-auto">
          <h3 className="text-lg font-semibold text-center mb-5 text-foreground/90">
            Financial Data Workflow
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {workflow.map((stage, index) => (
              <div
                key={index}
                className="bg-card p-5 rounded-xl shadow-sm border border-border text-center card-interactive"
              >
                <span className="inline-block text-xs font-bold tracking-wider uppercase text-primary bg-primary/10 px-2.5 py-1 rounded-full mb-2">
                  {stage.step} · {stage.title}
                </span>
                <p className="text-sm text-foreground/80 font-medium">{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinancialData;
