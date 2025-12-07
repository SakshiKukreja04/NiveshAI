import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import DashboardCard from "@/components/dashboard/DashboardCard";
import DecisionBadge from "@/components/dashboard/DecisionBadge";
import RiskPieChart from "@/components/dashboard/RiskPieChart";
import ChatbotWidget from "@/components/dashboard/ChatbotWidget";
import {
  TrendingUp,
  Download,
  Play,
  Pause,
  Plus,
  Bookmark,
  ExternalLink,
  AlertTriangle,
  CheckCircle,
  Users,
  Target,
  Cpu,
  BarChart3,
  Shield,
  Volume2,
  FileText,
} from "lucide-react";

// Mock data for the dashboard
const startupData = {
  name: "TechFlow AI",
  stage: "Series A",
  sector: "SaaS",
  location: "San Francisco, USA",
  decision: "proceed" as const,
  confidenceScore: 85,
  summary: `TechFlow AI is a promising AI-native SaaS company targeting enterprise workflow automation. The company demonstrates strong product-market fit with a 120% net revenue retention rate and clear path to $5M ARR within 12 months. The founding team combines deep technical expertise with strong go-to-market experience.

Key strengths include a defensible AI-first approach, early enterprise traction with notable logos (including 3 Fortune 500 pilots), and capital-efficient growth metrics. Primary concerns center on the competitive landscape with well-funded incumbents and dependency on key AI infrastructure providers.

Overall, the investment thesis is compelling given the large TAM, strong unit economics, and experienced team. Recommend proceeding with deeper technical and customer due diligence.`,
  snapshot: {
    name: "TechFlow AI",
    location: "San Francisco, USA",
    sector: "Enterprise SaaS",
    stage: "Revenue / Series A",
    customerType: "B2B Enterprise",
    pricingModel: "Subscription (Annual)",
    fundingRaised: "$4.2M",
    teamSize: "18",
    website: "https://techflow.ai",
  },
  founders: {
    summary: [
      "CEO: Ex-Google PM with 10 years experience, Stanford MBA",
      "CTO: PhD AI/ML from MIT, former Stripe engineer",
      "COO: Ex-McKinsey, scaled 2 startups to acquisition",
    ],
    strengthScore: 8.5,
    redFlags: [
      "CTO is first-time founder",
      "No prior co-founder relationship",
    ],
  },
  market: {
    problem: {
      clarity: "High",
      persona: "Enterprise IT & Operations teams",
      painIntensity: "Severe - manual workflows cost $500K+/year",
    },
    data: {
      tam: "$45B",
      sam: "$12B",
      som: "$1.2B",
      cagr: "24%",
    },
    commentary: "The market appears rapidly growing with clear tailwinds from AI adoption in enterprises. Key strategic advantage lies in the AI-native approach vs. legacy workflow tools retrofitting AI features.",
  },
  product: {
    overview: "AI-powered workflow automation platform that learns from existing processes and suggests optimizations using LLMs and proprietary ML models.",
    techStack: ["Python", "React", "PostgreSQL", "OpenAI API", "Custom ML Models", "AWS"],
    defensibility: "Proprietary training data from 50+ enterprise implementations, patent-pending optimization algorithms, strong data moat building.",
    readiness: {
      mvpBuilt: true,
      payingUsers: true,
      aiDependency: "Medium",
      differentiation: "High",
    },
  },
  traction: {
    metrics: {
      mrr: "$180K",
      arr: "$2.1M",
      cac: "$12K",
      ltv: "$145K",
      churn: "2.1%",
      userGrowth: "15% MoM",
      salesCycle: "45 days",
    },
    analysis: "Strong MoM growth with improving unit economics. NRR of 120% indicates excellent expansion revenue. PMF signals are clear with 3 Fortune 500 pilots converting to paid. Churn is best-in-class for enterprise SaaS.",
  },
  competition: [
    { name: "Zapier", region: "US", pricing: "$$$", differentiation: "Consumer-focused, limited AI" },
    { name: "Monday.com", region: "Israel", pricing: "$$", differentiation: "Project mgmt, not workflow automation" },
    { name: "UiPath", region: "US", pricing: "$$$$", differentiation: "RPA legacy, retrofitting AI" },
  ],
  risks: {
    scores: {
      financial: 25,
      execution: 40,
      market: 20,
      tech: 45,
      competitive: 55,
    },
    topRisks: [
      { level: "high", text: "Competitive pressure from well-funded incumbents adding AI features" },
      { level: "medium", text: "Dependency on OpenAI API for core functionality" },
      { level: "low", text: "Enterprise sales cycle may lengthen in current macro environment" },
    ],
  },
};

const getRiskLabel = (value: number) => {
  if (value > 50) return { text: "High Risk", color: "text-[#DC2626]", bg: "bg-[#DC2626]" };
  if (value > 30) return { text: "Moderate", color: "text-[#FACC15]", bg: "bg-[#FACC15]" };
  return { text: "Low Risk", color: "text-[#16A34A]", bg: "bg-[#16A34A]" };
};

const getHealthStatus = (value: number): "good" | "warning" | "risk" => {
  if (value > 50) return "risk";
  if (value > 30) return "warning";
  return "good";
};

const Dashboard = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);

  // Calculate overall health for sections
  const marketHealth = getHealthStatus(startupData.risks.scores.market);
  const productHealth = getHealthStatus(startupData.risks.scores.tech);
  const tractionHealth = getHealthStatus(startupData.risks.scores.competitive);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 container-narrow py-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-start justify-between gap-6 mb-8 animate-fade-up">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-foreground">{startupData.name}</h1>
              <span className="px-2 py-1 rounded-md bg-secondary text-xs font-medium text-muted-foreground">
                {startupData.stage}
              </span>
              <span className="px-2 py-1 rounded-md bg-secondary text-xs font-medium text-muted-foreground">
                {startupData.sector}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{startupData.location}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="accent" className="shadow-md">
              <Bookmark className="h-4 w-4 mr-2" />
              Save to My Deals
            </Button>
            <Button variant="default" className="shadow-md">
              <FileText className="h-4 w-4 mr-2" />
              Download Report (PDF)
            </Button>
            <Button variant="outline">
              <Volume2 className="h-4 w-4 mr-2" />
              Download Audio (WAV)
            </Button>
          </div>
        </div>

        {/* Decision & Confidence - Prominent Display */}
        <div className="mb-8 animate-fade-up animation-delay-100">
          <DecisionBadge 
            decision={startupData.decision} 
            confidenceScore={startupData.confidenceScore} 
          />
        </div>

        {/* Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content - 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            {/* Executive Summary */}
            <DashboardCard title="Executive Summary" icon={<TrendingUp className="h-5 w-5" />}>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {startupData.summary}
              </p>
            </DashboardCard>

            {/* Startup Snapshot */}
            <DashboardCard title="Startup Snapshot" icon={<Target className="h-5 w-5" />}>
              <div className="grid sm:grid-cols-2 gap-4">
                {Object.entries(startupData.snapshot).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-border/50 last:border-0">
                    <span className="text-sm text-muted-foreground capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    {key === 'website' ? (
                      <a href={value} target="_blank" rel="noopener noreferrer" className="text-sm text-accent hover:underline flex items-center gap-1">
                        Visit <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="text-sm font-medium text-foreground">{value}</span>
                    )}
                  </div>
                ))}
              </div>
            </DashboardCard>

            {/* Founder & Team */}
            <DashboardCard title="Founder & Team Assessment" icon={<Users className="h-5 w-5" />}>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-2">Background Summary</h4>
                  <ul className="space-y-1">
                    {startupData.founders.summary.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50">
                  <span className="text-sm text-muted-foreground">Founder Strength Score</span>
                  <div className="flex-1 h-2 rounded-full bg-border overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#16A34A]"
                      style={{ width: `${(startupData.founders.strengthScore / 10) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-foreground">{startupData.founders.strengthScore}/10</span>
                </div>

                {startupData.founders.redFlags.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-2">Potential Concerns</h4>
                    <ul className="space-y-1">
                      {startupData.founders.redFlags.map((flag, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <AlertTriangle className="h-4 w-4 text-[#FACC15] shrink-0 mt-0.5" />
                          {flag}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </DashboardCard>

            {/* Market Opportunity */}
            <DashboardCard 
              title="Problem & Market Opportunity" 
              icon={<BarChart3 className="h-5 w-5" />}
              healthStatus={marketHealth}
            >
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-3">Problem Analysis</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Clarity</span>
                      <span className="font-medium text-foreground">{startupData.market.problem.clarity}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Target Persona</span>
                      <span className="font-medium text-foreground">{startupData.market.problem.persona}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Pain Intensity: </span>
                      <span className="font-medium text-foreground">{startupData.market.problem.painIntensity}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-foreground mb-3">Market Data</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(startupData.market.data).map(([key, value]) => (
                      <div key={key} className="p-2 rounded-lg bg-secondary/50 text-center">
                        <p className="text-lg font-bold text-foreground">{value}</p>
                        <p className="text-xs text-muted-foreground uppercase">{key}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/10">
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">AI Commentary: </span>
                  {startupData.market.commentary}
                </p>
              </div>
            </DashboardCard>

            {/* Product & Tech */}
            <DashboardCard 
              title="Product & Technology" 
              icon={<Cpu className="h-5 w-5" />}
              healthStatus={productHealth}
            >
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-2">Product Overview</h4>
                  <p className="text-sm text-muted-foreground">{startupData.product.overview}</p>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-foreground mb-2">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {startupData.product.techStack.map((tech) => (
                      <span key={tech} className="px-2 py-1 rounded-md bg-secondary text-xs font-medium text-muted-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-foreground mb-2">Defensibility</h4>
                  <p className="text-sm text-muted-foreground">{startupData.product.defensibility}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {Object.entries(startupData.product.readiness).map(([key, value]) => (
                    <div key={key} className="p-2 rounded-lg bg-secondary/50 text-center">
                      <p className="text-sm font-medium text-foreground">
                        {typeof value === 'boolean' ? (value ? '✅ Yes' : '❌ No') : value}
                      </p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </DashboardCard>

            {/* Traction */}
            <DashboardCard 
              title="Traction & Growth Metrics" 
              icon={<TrendingUp className="h-5 w-5" />}
              healthStatus={tractionHealth}
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {Object.entries(startupData.traction.metrics).map(([key, value]) => (
                  <div key={key} className="p-3 rounded-lg bg-secondary/50 text-center">
                    <p className="text-lg font-bold text-foreground">{value}</p>
                    <p className="text-xs text-muted-foreground uppercase">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-lg bg-accent/5 border border-accent/10">
                <h4 className="text-sm font-medium text-foreground mb-1">Growth Quality Analysis</h4>
                <p className="text-sm text-muted-foreground">{startupData.traction.analysis}</p>
              </div>
            </DashboardCard>

            {/* Competition */}
            <DashboardCard title="Competitive Landscape" icon={<Shield className="h-5 w-5" />}>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 font-medium text-foreground">Competitor</th>
                      <th className="text-left py-2 font-medium text-foreground">Region</th>
                      <th className="text-left py-2 font-medium text-foreground">Pricing</th>
                      <th className="text-left py-2 font-medium text-foreground">Differentiation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {startupData.competition.map((comp) => (
                      <tr key={comp.name} className="border-b border-border/50">
                        <td className="py-2 text-foreground">{comp.name}</td>
                        <td className="py-2 text-muted-foreground">{comp.region}</td>
                        <td className="py-2 text-muted-foreground">{comp.pricing}</td>
                        <td className="py-2 text-muted-foreground">{comp.differentiation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </DashboardCard>
          </div>

          {/* Sidebar - 1 column */}
          <div className="space-y-6">
            {/* Risk Visualization */}
            <DashboardCard title="Risk & Red Flags" icon={<AlertTriangle className="h-5 w-5" />}>
              <div className="space-y-4">
                {/* Risk Bars */}
                {Object.entries(startupData.risks.scores).map(([key, value]) => {
                  const risk = getRiskLabel(value);
                  return (
                    <div key={key}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground capitalize">{key} Risk</span>
                        <span className={`font-medium px-2 py-0.5 rounded-full text-xs ${
                          value > 50 ? 'bg-[#DC2626]/10 text-[#DC2626]' : 
                          value > 30 ? 'bg-[#FACC15]/10 text-[#B45309]' : 
                          'bg-[#16A34A]/10 text-[#16A34A]'
                        }`}>
                          {risk.text}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-border overflow-hidden">
                        <div
                          className={`h-full rounded-full ${risk.bg}`}
                          style={{ width: `${value}%` }}
                        />
                      </div>
                    </div>
                  );
                })}

                <div className="pt-4 border-t border-border">
                  <h4 className="text-sm font-medium text-foreground mb-3">Top Risks</h4>
                  <ul className="space-y-2">
                    {startupData.risks.topRisks.map((risk, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className={`mt-0.5 px-2 py-0.5 rounded-full text-xs font-medium ${
                          risk.level === 'high' ? 'bg-[#DC2626] text-white' : 
                          risk.level === 'medium' ? 'bg-[#FACC15] text-foreground' : 
                          'bg-[#16A34A] text-white'
                        }`}>
                          {risk.level === 'high' ? 'High' : risk.level === 'medium' ? 'Med' : 'Low'}
                        </span>
                        <span className="flex-1">{risk.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </DashboardCard>

            {/* Risk Pie Chart */}
            <DashboardCard title="Risk Distribution by Category" icon={<BarChart3 className="h-5 w-5" />}>
              <RiskPieChart data={startupData.risks.scores} />
            </DashboardCard>

            {/* Audio Summary */}
            <DashboardCard title="Audio Summary" icon={<Volume2 className="h-5 w-5" />}>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  3-minute AI-generated voice recap of this startup's investment case.
                </p>

                {/* Audio Player */}
                <div className="p-4 rounded-lg bg-secondary/50">
                  <div className="flex items-center gap-3 mb-3">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="h-10 w-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center hover:bg-accent/90 transition-colors"
                    >
                      {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
                    </button>
                    <div className="flex-1">
                      <div className="h-2 rounded-full bg-border overflow-hidden">
                        <div
                          className="h-full rounded-full bg-accent transition-all"
                          style={{ width: `${audioProgress}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>0:00</span>
                        <span>3:24</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Button variant="outline" className="w-full" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download Audio (.wav)
                </Button>
              </div>
            </DashboardCard>

            {/* Actions */}
            <div className="space-y-3">
              <Link to="/upload">
                <Button variant="outline" className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Evaluate Another Startup
                </Button>
              </Link>
              <Link to="/my-deals">
                <Button variant="secondary" className="w-full">
                  <Bookmark className="h-4 w-4 mr-2" />
                  View All My Deals
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Chatbot Widget */}
      <ChatbotWidget />
    </div>
  );
};

export default Dashboard;
