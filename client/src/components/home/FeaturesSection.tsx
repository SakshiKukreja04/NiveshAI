import { FileText, BarChart3, GitCompare, Headphones, Download, MessageCircle } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Auto-Generated Deal Reports",
    description: "VC-grade summaries with executive overview, team analysis, traction metrics, and market positioning.",
  },
  {
    icon: BarChart3,
    title: "Risk Visualization",
    description: "Interactive heatmaps and radar charts for metric anomalies, red flags, and investment risks.",
  },
  {
    icon: GitCompare,
    title: "Benchmarking Engine",
    description: "Compare startups against sector peers across SaaS, FinTech, DeepTech, and more.",
  },
  {
    icon: Headphones,
    title: "AI Audio Summary",
    description: "3-minute analyst-style voice recap for on-the-go review and quick team briefings.",
  },
  {
    icon: Download,
    title: "PDF + WAV Export",
    description: "Download full reports and audio summaries as shareable files for your investment committee.",
  },
  {
    icon: MessageCircle,
    title: "Follow-up Q&A",
    description: "Ask instant follow-up questions about deals with AI-powered analysis and data-driven insights.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="section-padding bg-secondary/30">
      <div className="container-narrow">
        <div className="text-center mb-16 animate-fade-up">
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Everything You Need for Smarter Deals
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Purpose-built tools for VCs, angels, and accelerators to evaluate startups faster and with greater confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`glass-card p-6 hover-lift animate-fade-up`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent mb-4">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
