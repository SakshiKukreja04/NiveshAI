import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const CTASection = () => {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-navy-light p-12 lg:p-16 animate-fade-up">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full blur-2xl" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              <span>Start Evaluating Today</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Evaluate More Startups in Less Time — With More Confidence.
            </h2>

            <p className="text-lg text-primary-foreground/80 mb-8">
              Join hundreds of investors who are making smarter decisions with NiveshAI's 
              AI-powered analysis.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/login">
                <Button
                  variant="accent"
                  size="xl"
                  className="group bg-accent hover:bg-accent/90 shadow-glow"
                >
                  Login to Start Evaluating
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>

            <p className="mt-6 text-sm text-primary-foreground/60">
              No credit card required · Free tier available
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
