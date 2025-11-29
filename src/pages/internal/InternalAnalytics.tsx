import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const progressData = [
  { name: "Week 1", clients: 12, completed: 8 },
  { name: "Week 2", clients: 15, completed: 10 },
  { name: "Week 3", clients: 18, completed: 14 },
  { name: "Week 4", clients: 20, completed: 16 },
];

const taskCompletionData = [
  { task: "Event Details", stuck: 2, completed: 22 },
  { task: "Team Setup", stuck: 5, completed: 19 },
  { task: "Training", stuck: 3, completed: 21 },
  { task: "Analytics", stuck: 8, completed: 16 },
  { task: "Financial", stuck: 10, completed: 14 },
];

const specialistPerformance = [
  { name: "Sarah Johnson", clients: 8, avgTime: 4.2, completionRate: 87 },
  { name: "Mike Chen", clients: 6, avgTime: 5.8, completionRate: 75 },
  { name: "Emma Davis", clients: 7, avgTime: 4.5, completionRate: 85 },
  { name: "Alex Martinez", clients: 5, avgTime: 6.2, completionRate: 68 },
];

export default function InternalAnalytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Analytics Dashboard</h1>
        <p className="text-muted-foreground">Track onboarding performance and identify improvement areas</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4 text-foreground">Client Progress Over Time</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
              />
              <Line type="monotone" dataKey="clients" stroke="hsl(var(--primary))" strokeWidth={2} />
              <Line type="monotone" dataKey="completed" stroke="hsl(var(--success))" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4 text-foreground">Task Completion Analysis</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={taskCompletionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="task" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
              />
              <Bar dataKey="completed" fill="hsl(var(--success))" />
              <Bar dataKey="stuck" fill="hsl(var(--warning))" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4 text-foreground">Specialist Performance</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Specialist</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Active Clients</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Avg. Time (days)</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Completion Rate</th>
              </tr>
            </thead>
            <tbody>
              {specialistPerformance.map((specialist) => (
                <tr key={specialist.name} className="border-b border-border hover:bg-muted/50">
                  <td className="py-3 px-4 text-sm font-medium text-foreground">{specialist.name}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">{specialist.clients}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">{specialist.avgTime}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-secondary rounded-full h-2 max-w-[100px]">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${specialist.completionRate}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-foreground">{specialist.completionRate}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 text-center">
          <p className="text-sm text-muted-foreground mb-2">Average Completion Time</p>
          <p className="text-3xl font-bold text-foreground">5.2 days</p>
          <p className="text-xs text-success mt-1">↓ 1.3 days from last month</p>
        </Card>
        <Card className="p-6 text-center">
          <p className="text-sm text-muted-foreground mb-2">Overall Completion Rate</p>
          <p className="text-3xl font-bold text-foreground">79%</p>
          <p className="text-xs text-success mt-1">↑ 4% from last month</p>
        </Card>
        <Card className="p-6 text-center">
          <p className="text-sm text-muted-foreground mb-2">Client Satisfaction</p>
          <p className="text-3xl font-bold text-foreground">4.6/5</p>
          <p className="text-xs text-success mt-1">↑ 0.2 from last month</p>
        </Card>
      </div>
    </div>
  );
}
