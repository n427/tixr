import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Users, Building2, CheckCircle2, TrendingUp } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="text-4xl font-bold text-primary">TIXR</div>
            <div className="text-4xl font-normal text-foreground">STUDIO</div>
          </div>
          <h1 className="text-5xl font-bold text-foreground mb-4">Onboarding Portal</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Streamlined client onboarding and specialist management for event success
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          <Card className="p-8 hover:shadow-lg transition-all cursor-pointer" onClick={() => navigate("/client")}>
            <div className="space-y-4">
              <div className="p-4 bg-primary/10 rounded-full w-fit">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Client Portal</h2>
              <p className="text-muted-foreground">
                Access your personalized onboarding checklist, track progress, and explore resources
              </p>
              <Button className="w-full">Enter Client Portal</Button>
            </div>
          </Card>

          <Card className="p-8 hover:shadow-lg transition-all cursor-pointer" onClick={() => navigate("/internal")}>
            <div className="space-y-4">
              <div className="p-4 bg-accent/10 rounded-full w-fit">
                <Building2 className="h-8 w-8 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Specialist Portal</h2>
              <p className="text-muted-foreground">
                Monitor client progress, manage assignments, and optimize the onboarding process
              </p>
              <Button className="w-full" variant="secondary">
                Enter Specialist Portal
              </Button>
            </div>
          </Card>
        </div>

        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-3">
              <div className="p-3 bg-success/10 rounded-full w-fit mx-auto">
                <CheckCircle2 className="h-6 w-6 text-success" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Auto-Completion Tracking</h3>
              <p className="text-sm text-muted-foreground">
                Tasks automatically mark themselves complete based on system activity
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="p-3 bg-warning/10 rounded-full w-fit mx-auto">
                <TrendingUp className="h-6 w-6 text-warning" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Progress Analytics</h3>
              <p className="text-sm text-muted-foreground">
                Real-time insights into client progress and common bottlenecks
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="p-3 bg-primary/10 rounded-full w-fit mx-auto">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Team Collaboration</h3>
              <p className="text-sm text-muted-foreground">
                Specialists can easily manage and track multiple client journeys
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
