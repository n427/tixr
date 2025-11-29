import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, TrendingUp, Users, DollarSign, ArrowUpRight, ArrowDownRight, RotateCcw } from "lucide-react";
import { useWalkthrough } from "@/contexts/WalkthroughContext";
import { toast } from "@/hooks/use-toast";

const metrics = [
  {
    title: "Tickets Sold",
    value: "2,847",
    change: "+324",
    trend: "up",
    icon: Users,
  },
  {
    title: "Total Revenue",
    value: "$142,500",
    change: "+18%",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Attendance Rate",
    value: "87%",
    change: "+5%",
    trend: "up",
    icon: TrendingUp,
  },
  {
    title: "Active Events",
    value: "8",
    change: "+2",
    trend: "up",
    icon: BarChart3,
  },
];

const analyticsCards = [
  {
    title: "Sales Reports",
    description: "Download comprehensive sales reports with revenue breakdown by ticket type, date, and payment method",
    icon: DollarSign,
  },
  {
    title: "Attendance Analytics",
    description: "Track check-in rates, no-shows, and attendance patterns across all your events",
    icon: Users,
  },
  {
    title: "Real-time Dashboard",
    description: "Monitor ticket sales and revenue as they happen with live updating charts and metrics",
    icon: BarChart3,
  },
];

export default function ClientAnalytics() {
  const { resetWalkthrough, openWalkthrough } = useWalkthrough();

  const handleResetWalkthrough = () => {
    resetWalkthrough("analytics");
    toast({
      title: "Walkthrough reset",
      description: "You can now start the analytics walkthrough again.",
    });
  };

  const handleStartWalkthrough = () => {
    openWalkthrough("analytics");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Analytics</h1>
          <p className="text-muted-foreground">Track your event performance and engagement metrics</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleResetWalkthrough}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset Walkthrough
          </Button>
          <Button variant="outline" onClick={handleStartWalkthrough}>
            Start Walkthrough
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <Card 
            key={metric.title} 
            className="p-6"
            data-metric={index === 0 ? "tickets-sold" : index === 1 ? "revenue" : index === 2 ? "attendance" : "events"}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <metric.icon className="h-5 w-5 text-primary" />
              </div>
              <div
                className={`flex items-center gap-1 text-xs font-medium ${
                  metric.trend === "up" ? "text-success" : "text-destructive"
                }`}
              >
                {metric.trend === "up" ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowDownRight className="h-4 w-4" />
                )}
                {metric.change}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">{metric.title}</p>
              <p className="text-2xl font-bold text-foreground">{metric.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4 text-foreground">Events</h2>
        <p className="text-muted-foreground mb-6">Select an analytics tool to use for your events</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-chart="sales">
          {analyticsCards.map((card) => (
            <Card
              key={card.title}
              className="p-8 hover:shadow-lg transition-all cursor-pointer hover:border-primary"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-primary/10 rounded-full">
                  <card.icon className="h-12 w-12 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{card.title}</h3>
                <p className="text-muted-foreground">{card.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
