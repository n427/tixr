import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  TrendingUp, 
  Search,
  Filter,
  Download,
  Calendar
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface TaskProgress {
  taskId: string;
  taskName: string;
  completed: boolean;
  timeSpent: number; // in hours
  stuck: boolean;
  lastActivity: string;
  attempts: number;
}

interface ClientProgress {
  id: number;
  name: string;
  email: string;
  specialist: string;
  overallProgress: number;
  tasks: TaskProgress[];
  daysSinceStart: number;
  lastActive: string;
  status: "on-track" | "stuck" | "at-risk" | "completed";
}

const mockClients: ClientProgress[] = [
  {
    id: 1,
    name: "Acme Events Inc.",
    email: "john@acmeevents.com",
    specialist: "Sarah Johnson",
    overallProgress: 80,
    daysSinceStart: 3,
    lastActive: "2 hours ago",
    status: "on-track",
    tasks: [
      { taskId: "event-details", taskName: "Add Event Details", completed: true, timeSpent: 1.5, stuck: false, lastActivity: "2 days ago", attempts: 1 },
      { taskId: "team-members", taskName: "Invite Team Members", completed: true, timeSpent: 0.8, stuck: false, lastActivity: "1 day ago", attempts: 1 },
      { taskId: "training", taskName: "Book Training Session", completed: true, timeSpent: 0.5, stuck: false, lastActivity: "1 day ago", attempts: 1 },
      { taskId: "analytics", taskName: "Explore Analytics", completed: false, timeSpent: 2.3, stuck: true, lastActivity: "3 hours ago", attempts: 3 },
      { taskId: "financial", taskName: "Add Financial Information", completed: false, timeSpent: 0, stuck: false, lastActivity: "Not started", attempts: 0 },
    ],
  },
  {
    id: 2,
    name: "Festival Productions",
    email: "mary@festprod.com",
    specialist: "Mike Chen",
    overallProgress: 45,
    daysSinceStart: 7,
    lastActive: "3 days ago",
    status: "stuck",
    tasks: [
      { taskId: "event-details", taskName: "Add Event Details", completed: true, timeSpent: 3.2, stuck: false, lastActivity: "5 days ago", attempts: 2 },
      { taskId: "team-members", taskName: "Invite Team Members", completed: false, timeSpent: 4.5, stuck: true, lastActivity: "3 days ago", attempts: 5 },
      { taskId: "training", taskName: "Book Training Session", completed: false, timeSpent: 0, stuck: false, lastActivity: "Not started", attempts: 0 },
      { taskId: "analytics", taskName: "Explore Analytics", completed: false, timeSpent: 0, stuck: false, lastActivity: "Not started", attempts: 0 },
      { taskId: "financial", taskName: "Add Financial Information", completed: false, timeSpent: 0, stuck: false, lastActivity: "Not started", attempts: 0 },
    ],
  },
  {
    id: 3,
    name: "Concert Masters",
    email: "david@concertmasters.com",
    specialist: "Emma Davis",
    overallProgress: 95,
    daysSinceStart: 2,
    lastActive: "1 hour ago",
    status: "on-track",
    tasks: [
      { taskId: "event-details", taskName: "Add Event Details", completed: true, timeSpent: 1.2, stuck: false, lastActivity: "2 days ago", attempts: 1 },
      { taskId: "team-members", taskName: "Invite Team Members", completed: true, timeSpent: 0.6, stuck: false, lastActivity: "1 day ago", attempts: 1 },
      { taskId: "training", taskName: "Book Training Session", completed: true, timeSpent: 0.4, stuck: false, lastActivity: "1 day ago", attempts: 1 },
      { taskId: "analytics", taskName: "Explore Analytics", completed: true, timeSpent: 1.8, stuck: false, lastActivity: "5 hours ago", attempts: 1 },
      { taskId: "financial", taskName: "Add Financial Information", completed: false, timeSpent: 0.3, stuck: false, lastActivity: "1 hour ago", attempts: 1 },
    ],
  },
];

export default function ProgressTracking() {
  const [clients, setClients] = useState<ClientProgress[]>(mockClients);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [expandedClient, setExpandedClient] = useState<number | null>(null);

  const filteredClients = clients.filter((client) => {
    const matchesSearch = 
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || client.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      "on-track": "bg-success/10 text-success",
      "stuck": "bg-warning/10 text-warning",
      "at-risk": "bg-destructive/10 text-destructive",
      "completed": "bg-primary/10 text-primary",
    };
    return variants[status as keyof typeof variants] || "bg-secondary";
  };

  const getStuckTasksCount = (tasks: TaskProgress[]) => {
    return tasks.filter(t => t.stuck).length;
  };

  const getTotalTimeSpent = (tasks: TaskProgress[]) => {
    return tasks.reduce((sum, task) => sum + task.timeSpent, 0).toFixed(1);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Progress Tracking Dashboard</h1>
          <p className="text-muted-foreground">Monitor task completion, identify blockers, and track time spent</p>
        </div>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Total Clients</p>
            <TrendingUp className="h-4 w-4 text-primary" />
          </div>
          <p className="text-2xl font-bold text-foreground">{clients.length}</p>
          <p className="text-xs text-muted-foreground mt-1">Active onboarding</p>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Stuck Tasks</p>
            <AlertCircle className="h-4 w-4 text-warning" />
          </div>
          <p className="text-2xl font-bold text-foreground">
            {clients.reduce((sum, c) => sum + getStuckTasksCount(c.tasks), 0)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">Need attention</p>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Avg. Time Spent</p>
            <Clock className="h-4 w-4 text-accent" />
          </div>
          <p className="text-2xl font-bold text-foreground">
            {(clients.reduce((sum, c) => sum + parseFloat(getTotalTimeSpent(c.tasks)), 0) / clients.length).toFixed(1)}h
          </p>
          <p className="text-xs text-muted-foreground mt-1">Per client</p>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Completion Rate</p>
            <CheckCircle2 className="h-4 w-4 text-success" />
          </div>
          <p className="text-2xl font-bold text-foreground">
            {Math.round(clients.reduce((sum, c) => sum + c.overallProgress, 0) / clients.length)}%
          </p>
          <p className="text-xs text-muted-foreground mt-1">Average progress</p>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search clients..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="on-track">On Track</SelectItem>
            <SelectItem value="stuck">Stuck</SelectItem>
            <SelectItem value="at-risk">At Risk</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Client Progress List */}
      <div className="space-y-4">
        {filteredClients.map((client) => (
          <Card key={client.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-semibold text-foreground">{client.name}</h3>
                  <Badge className={getStatusBadge(client.status)}>
                    {client.status.replace("-", " ").toUpperCase()}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{client.email}</span>
                  <span>•</span>
                  <span>Specialist: {client.specialist}</span>
                  <span>•</span>
                  <span>Day {client.daysSinceStart} of onboarding</span>
                  <span>•</span>
                  <span>Last active: {client.lastActive}</span>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setExpandedClient(expandedClient === client.id ? null : client.id)}
              >
                {expandedClient === client.id ? "Hide Details" : "View Details"}
              </Button>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Overall Progress</span>
                <span className="font-medium text-foreground">{client.overallProgress}%</span>
              </div>
              <Progress value={client.overallProgress} className="h-2" />
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center p-3 bg-secondary rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Tasks Completed</p>
                <p className="text-lg font-bold text-foreground">
                  {client.tasks.filter(t => t.completed).length} / {client.tasks.length}
                </p>
              </div>
              <div className="text-center p-3 bg-secondary rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Stuck Tasks</p>
                <p className="text-lg font-bold text-warning">
                  {getStuckTasksCount(client.tasks)}
                </p>
              </div>
              <div className="text-center p-3 bg-secondary rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Time Spent</p>
                <p className="text-lg font-bold text-foreground">
                  {getTotalTimeSpent(client.tasks)}h
                </p>
              </div>
            </div>

            {/* Expanded Task Details */}
            {expandedClient === client.id && (
              <div className="mt-4 pt-4 border-t border-border">
                <h4 className="font-semibold text-foreground mb-3">Task Breakdown</h4>
                <div className="space-y-3">
                  {client.tasks.map((task) => (
                    <div
                      key={task.taskId}
                      className={`p-4 rounded-lg border ${
                        task.stuck
                          ? "border-warning bg-warning/5"
                          : task.completed
                          ? "border-success bg-success/5"
                          : "border-border bg-card"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {task.completed ? (
                            <CheckCircle2 className="h-5 w-5 text-success" />
                          ) : task.stuck ? (
                            <AlertCircle className="h-5 w-5 text-warning" />
                          ) : (
                            <Clock className="h-5 w-5 text-muted-foreground" />
                          )}
                          <span className="font-medium text-foreground">{task.taskName}</span>
                        </div>
                        {task.stuck && (
                          <Badge variant="outline" className="border-warning text-warning">
                            Stuck
                          </Badge>
                        )}
                      </div>
                      <div className="grid grid-cols-3 gap-4 mt-3 text-sm">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Time Spent</p>
                          <p className="font-medium text-foreground">{task.timeSpent}h</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Attempts</p>
                          <p className="font-medium text-foreground">{task.attempts}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Last Activity</p>
                          <p className="font-medium text-foreground">{task.lastActivity}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}


