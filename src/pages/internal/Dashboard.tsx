import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Users, CheckCircle2, AlertCircle, Clock, TrendingUp } from "lucide-react";

const stats = [
  {
    title: "Active Clients",
    value: "24",
    change: "+3 this week",
    icon: Users,
    color: "text-primary",
  },
  {
    title: "Completed Onboarding",
    value: "18",
    change: "75% completion rate",
    icon: CheckCircle2,
    color: "text-success",
  },
  {
    title: "Needs Attention",
    value: "6",
    change: "Stuck on setup",
    icon: AlertCircle,
    color: "text-warning",
  },
  {
    title: "Avg. Completion Time",
    value: "5.2 days",
    change: "-1.3 days from last month",
    icon: Clock,
    color: "text-accent",
  },
];

const recentClients = [
  {
    id: 1,
    name: "Acme Events Inc.",
    progress: 80,
    specialist: "Sarah Johnson",
    status: "On Track",
    lastActive: "2 hours ago",
  },
  {
    id: 2,
    name: "Festival Productions",
    progress: 45,
    specialist: "Mike Chen",
    status: "Needs Follow-up",
    lastActive: "3 days ago",
  },
  {
    id: 3,
    name: "Concert Masters",
    progress: 95,
    specialist: "Emma Davis",
    status: "Almost Done",
    lastActive: "1 hour ago",
  },
  {
    id: 4,
    name: "Sports Arena LLC",
    progress: 30,
    specialist: "Alex Martinez",
    status: "Getting Started",
    lastActive: "5 hours ago",
  },
];

export default function InternalDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Specialist Dashboard</h1>
        <p className="text-muted-foreground">Monitor client progress and identify areas needing attention</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-2 rounded-lg bg-secondary ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">{stat.title}</p>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.change}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-foreground">Recent Client Activity</h2>
          <TrendingUp className="h-5 w-5 text-primary" />
        </div>
        <div className="space-y-4">
          {recentClients.map((client) => (
            <div key={client.id} className="border border-border rounded-lg p-4 hover:border-primary/50 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-foreground">{client.name}</h3>
                  <p className="text-sm text-muted-foreground">Specialist: {client.specialist}</p>
                </div>
                <div className="text-right">
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-medium ${
                      client.status === "On Track"
                        ? "bg-success/10 text-success"
                        : client.status === "Needs Follow-up"
                        ? "bg-warning/10 text-warning"
                        : client.status === "Almost Done"
                        ? "bg-primary/10 text-primary"
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {client.status}
                  </span>
                  <p className="text-xs text-muted-foreground mt-1">{client.lastActive}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium text-foreground">{client.progress}%</span>
                </div>
                <Progress value={client.progress} className="h-2" />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4 text-foreground">Common Blockers</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
              <span className="text-sm font-medium text-foreground">Financial Setup</span>
              <span className="text-sm text-muted-foreground">8 clients</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
              <span className="text-sm font-medium text-foreground">Team Invites</span>
              <span className="text-sm text-muted-foreground">5 clients</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
              <span className="text-sm font-medium text-foreground">Training Session</span>
              <span className="text-sm text-muted-foreground">3 clients</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4 text-foreground">Quick Actions</h2>
          <div className="space-y-2">
            <a href="/internal/notifications" className="block w-full text-left p-3 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors">
              <p className="font-medium text-foreground">Send Reminder Emails</p>
              <p className="text-sm text-muted-foreground">To 6 inactive clients</p>
            </a>
            <a href="/internal/progress" className="block w-full text-left p-3 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors">
              <p className="font-medium text-foreground">View Progress Tracking</p>
              <p className="text-sm text-muted-foreground">Detailed task breakdown</p>
            </a>
            <a href="/internal/errors" className="block w-full text-left p-3 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors">
              <p className="font-medium text-foreground">Check for Errors</p>
              <p className="text-sm text-muted-foreground">Run validation checks</p>
            </a>
            <a href="/internal/tasks" className="block w-full text-left p-3 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors">
              <p className="font-medium text-foreground">Customize Tasks</p>
              <p className="text-sm text-muted-foreground">Configure client checklists</p>
            </a>
          </div>
        </Card>
      </div>
    </div>
  );
}
