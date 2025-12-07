import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Header from "@/components/Header";
import { Upload as UploadIcon, FileText, X, Sparkles, Building2, Globe, DollarSign, Users } from "lucide-react";
import { toast } from "sonner";

const Upload = () => {
  const navigate = useNavigate();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    stage: "",
    sector: "",
    businessModel: "",
    website: "",
    fundingRaised: "",
    teamSize: "",
    notes: "",
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.sector || !formData.stage) {
      toast.error("Please fill in required fields");
      return;
    }

    setIsAnalyzing(true);

    // Simulate analysis
    await new Promise((resolve) => setTimeout(resolve, 3000));
    
    toast.success("Analysis complete!");
    navigate("/dashboard/techflow-ai");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 container-narrow py-8 lg:py-12">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8 animate-fade-up">
            <h1 className="text-3xl font-bold text-foreground mb-2">Add a Startup for Evaluation</h1>
            <p className="text-muted-foreground">
              Submit startup details and materials for AI-powered analysis
            </p>
          </div>

          {isAnalyzing ? (
            <AnalyzingState />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8 animate-fade-up animation-delay-100">
              {/* Basic Details Card */}
              <div className="glass-card p-6 rounded-xl">
                <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-accent" />
                  Basic Startup Details
                </h2>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">Startup Name *</Label>
                    <Input
                      id="name"
                      placeholder="e.g., TechFlow AI"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      placeholder="e.g., San Francisco, USA"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stage">Stage *</Label>
                    <Select
                      value={formData.stage}
                      onValueChange={(value) => setFormData({ ...formData, stage: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select stage" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pre-seed">Pre-seed</SelectItem>
                        <SelectItem value="seed">Seed</SelectItem>
                        <SelectItem value="series-a">Series A</SelectItem>
                        <SelectItem value="series-b">Series B</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sector">Sector *</Label>
                    <Select
                      value={formData.sector}
                      onValueChange={(value) => setFormData({ ...formData, sector: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select sector" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="saas">SaaS</SelectItem>
                        <SelectItem value="fintech">FinTech</SelectItem>
                        <SelectItem value="healthtech">HealthTech</SelectItem>
                        <SelectItem value="deeptech">DeepTech</SelectItem>
                        <SelectItem value="consumer">Consumer</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="businessModel">Business Model</Label>
                    <Select
                      value={formData.businessModel}
                      onValueChange={(value) => setFormData({ ...formData, businessModel: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select model" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="b2b">B2B</SelectItem>
                        <SelectItem value="b2c">B2C</SelectItem>
                        <SelectItem value="d2c">D2C</SelectItem>
                        <SelectItem value="marketplace">Marketplace</SelectItem>
                        <SelectItem value="saas">SaaS</SelectItem>
                        <SelectItem value="enterprise">Enterprise</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="website" className="flex items-center gap-1">
                      <Globe className="h-3 w-3" /> Website / App URL
                    </Label>
                    <Input
                      id="website"
                      placeholder="https://..."
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="funding" className="flex items-center gap-1">
                      <DollarSign className="h-3 w-3" /> Funding Raised
                    </Label>
                    <Input
                      id="funding"
                      placeholder="e.g., $2M"
                      value={formData.fundingRaised}
                      onChange={(e) => setFormData({ ...formData, fundingRaised: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="teamSize" className="flex items-center gap-1">
                      <Users className="h-3 w-3" /> Team Size
                    </Label>
                    <Input
                      id="teamSize"
                      placeholder="e.g., 12"
                      value={formData.teamSize}
                      onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Upload Section */}
              <div className="glass-card p-6 rounded-xl">
                <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                  <UploadIcon className="h-5 w-5 text-accent" />
                  Upload Materials
                </h2>

                {/* File Upload Zone */}
                <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-accent/50 transition-colors mb-6">
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    multiple
                    accept=".pdf,.ppt,.pptx,.txt,.doc,.docx"
                    onChange={handleFileChange}
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <div className="flex flex-col items-center">
                      <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                        <UploadIcon className="h-6 w-6 text-accent" />
                      </div>
                      <p className="text-foreground font-medium mb-1">
                        Drop files here or click to upload
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Pitch deck, transcripts, meeting notes (PDF, PPT, TXT)
                      </p>
                    </div>
                  </label>
                </div>

                {/* Uploaded Files */}
                {files.length > 0 && (
                  <div className="space-y-2 mb-6">
                    {files.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-accent" />
                          <span className="text-sm text-foreground">{file.name}</span>
                          <span className="text-xs text-muted-foreground">
                            ({(file.size / 1024).toFixed(1)} KB)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Additional Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Context / Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any additional context about the startup, recent developments, or specific concerns..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={4}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <Button type="submit" variant="hero" size="xl" className="group">
                  <Sparkles className="h-5 w-5" />
                  Run NiveshAI Analysis
                </Button>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
};

const AnalyzingState = () => {
  return (
    <div className="glass-card p-12 rounded-xl text-center animate-fade-in">
      <div className="relative mx-auto h-24 w-24 mb-8">
        <div className="absolute inset-0 rounded-full border-4 border-border" />
        <div className="absolute inset-0 rounded-full border-4 border-accent border-t-transparent animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles className="h-8 w-8 text-accent" />
        </div>
      </div>
      
      <h2 className="text-2xl font-bold text-foreground mb-3">Analyzing Startup...</h2>
      <p className="text-muted-foreground max-w-md mx-auto">
        Generating comprehensive report, risk scores, benchmarks, and audio summary. 
        This typically takes 30-60 seconds.
      </p>

      <div className="mt-8 space-y-3">
        <ProgressStep label="Extracting key information" complete />
        <ProgressStep label="Analyzing market & competition" complete />
        <ProgressStep label="Calculating risk scores" active />
        <ProgressStep label="Generating audio summary" />
      </div>
    </div>
  );
};

const ProgressStep = ({ label, complete, active }: { label: string; complete?: boolean; active?: boolean }) => {
  return (
    <div className="flex items-center gap-3 justify-center">
      <div className={`h-2 w-2 rounded-full ${complete ? 'bg-accent' : active ? 'bg-accent animate-pulse' : 'bg-border'}`} />
      <span className={`text-sm ${complete || active ? 'text-foreground' : 'text-muted-foreground'}`}>
        {label}
      </span>
    </div>
  );
};

export default Upload;
