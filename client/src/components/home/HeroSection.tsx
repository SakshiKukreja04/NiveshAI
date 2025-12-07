import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, TrendingUp, Shield, Zap } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden section-padding">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container-narrow">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium">
              <Zap className="h-4 w-4" />
              <span>AI-Powered Investment Analysis</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
              Invest With{" "}
              <span className="gradient-text">Intelligence</span>,
              <br />
              Not Guesswork.
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              NiveshAI turns pitch decks, emails, and transcripts into investor-ready 
              deal notes, risk scores, and audio summaries in minutes.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/signup">
                <Button variant="hero" size="xl" className="group">
                  Get Started
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Button variant="hero-outline" size="xl" className="group">
                <Play className="h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4 text-accent" />
                <span>SOC2 Compliant</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="h-4 w-4 text-accent" />
                <span>500+ Deals Analyzed</span>
              </div>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative animate-slide-in-right animation-delay-200">
            <div className="relative z-10">
              <DashboardPreview />
            </div>
            {/* Glow effect */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-accent/20 to-primary/20 rounded-3xl blur-3xl transform scale-95" />
          </div>
        </div>
      </div>
    </section>
  );
};

const DashboardPreview = () => {
  return (
    <div className="glass-card p-6 rounded-2xl border border-border/50 shadow-elevated">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-foreground">TechFlow AI</h3>
          <p className="text-sm text-muted-foreground">Series A · SaaS</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
            🟢 Proceed
          </span>
        </div>
      </div>

      {/* Confidence Score */}
      <div className="flex items-center gap-4 mb-6 p-4 rounded-xl bg-secondary/50">
        <div className="relative h-16 w-16">
          <svg className="h-16 w-16 -rotate-90" viewBox="0 0 36 36">
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="hsl(var(--border))"
              strokeWidth="3"
            />
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="hsl(var(--accent))"
              strokeWidth="3"
              strokeDasharray="85, 100"
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-foreground">
            85
          </span>
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">Confidence Score</p>
          <p className="text-xs text-muted-foreground">Strong investment signal</p>
        </div>
      </div>

      {/* Mini Risk Radar */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="p-3 rounded-lg bg-secondary/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Market Risk</span>
            <span className="text-xs font-medium text-accent">Low</span>
          </div>
          <div className="h-1.5 rounded-full bg-border overflow-hidden">
            <div className="h-full w-1/4 rounded-full bg-accent" />
          </div>
        </div>
        <div className="p-3 rounded-lg bg-secondary/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Tech Risk</span>
            <span className="text-xs font-medium text-yellow-500">Medium</span>
          </div>
          <div className="h-1.5 rounded-full bg-border overflow-hidden">
            <div className="h-full w-1/2 rounded-full bg-yellow-500" />
          </div>
        </div>
        <div className="p-3 rounded-lg bg-secondary/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Team Risk</span>
            <span className="text-xs font-medium text-accent">Low</span>
          </div>
          <div className="h-1.5 rounded-full bg-border overflow-hidden">
            <div className="h-full w-1/3 rounded-full bg-accent" />
          </div>
        </div>
        <div className="p-3 rounded-lg bg-secondary/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Competition</span>
            <span className="text-xs font-medium text-yellow-500">Medium</span>
          </div>
          <div className="h-1.5 rounded-full bg-border overflow-hidden">
            <div className="h-full w-2/5 rounded-full bg-yellow-500" />
          </div>
        </div>
      </div>

      {/* Summary Snippet */}
      <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
        <p className="text-sm text-muted-foreground leading-relaxed">
          <span className="font-medium text-foreground">Executive Summary:</span> Strong AI-native SaaS 
          with proven PMF in enterprise segment. Impressive 120% NRR with clear path to $5M ARR...
        </p>
      </div>
    </div>
  );
};

export default HeroSection;
