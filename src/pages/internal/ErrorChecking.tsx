import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  RefreshCw,
  ExternalLink,
  Shield,
  FileText
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

interface ErrorCheck {
  id: string;
  category: string;
  severity: "critical" | "warning" | "info";
  message: string;
  clientName: string;
  clientId: number;
  detectedAt: string;
  status: "new" | "reviewed" | "fixed" | "false-positive";
  details?: string;
}

const errorChecks: ErrorCheck[] = [
  {
    id: "1",
    category: "Event Details",
    severity: "critical",
    message: "Event date is in the past",
    clientName: "Acme Events Inc.",
    clientId: 1,
    detectedAt: "2024-01-17 10:30 AM",
    status: "new",
    details: "Event date set to 2024-01-10, which is 7 days ago. This will prevent ticket sales.",
  },
  {
    id: "2",
    category: "Financial Setup",
    severity: "critical",
    message: "Missing payment gateway configuration",
    clientName: "Festival Productions",
    clientId: 2,
    detectedAt: "2024-01-17 9:15 AM",
    status: "new",
    details: "Payment processing cannot be enabled without gateway configuration.",
  },
  {
    id: "3",
    category: "Event Details",
    severity: "warning",
    message: "Venue address is incomplete",
    clientName: "Concert Masters",
    clientId: 3,
    detectedAt: "2024-01-17 8:45 AM",
    status: "reviewed",
    details: "Venue address missing postal code. This may affect ticket delivery.",
  },
  {
    id: "4",
    category: "Team Setup",
    severity: "warning",
    message: "No team members invited",
    clientName: "Sports Arena LLC",
    clientId: 4,
    detectedAt: "2024-01-17 7:20 AM",
    status: "new",
    details: "Event has no team members. Collaboration features will be limited.",
  },
  {
    id: "5",
    category: "Financial Setup",
    severity: "critical",
    message: "Ticket price is set to $0.00",
    clientName: "Tech Conference Co.",
    clientId: 5,
    detectedAt: "2024-01-16 4:30 PM",
    status: "new",
    details: "All ticket types have $0.00 price. This may be intentional for free events, but should be confirmed.",
  },
  {
    id: "6",
    category: "Event Details",
    severity: "info",
    message: "Event description is very short",
    clientName: "Acme Events Inc.",
    clientId: 1,
    detectedAt: "2024-01-16 2:15 PM",
    status: "fixed",
    details: "Description is only 20 characters. Consider adding more details for better engagement.",
  },
];

export default function ErrorChecking() {
  const [checks, setChecks] = useState<ErrorCheck[]>(errorChecks);
  const [filterSeverity, setFilterSeverity] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredChecks = checks.filter((check) => {
    const matchesSeverity = filterSeverity === "all" || check.severity === filterSeverity;
    const matchesStatus = filterStatus === "all" || check.status === filterStatus;
    return matchesSeverity && matchesStatus;
  });

  const handleRunCheck = () => {
    toast({
      title: "Running error checks...",
      description: "Scanning all client events for critical errors.",
    });
    // Simulate check
    setTimeout(() => {
      toast({
        title: "Error check complete",
        description: "Found 3 new issues across client events.",
      });
    }, 2000);
  };

  const handleUpdateStatus = (checkId: string, newStatus: ErrorCheck["status"]) => {
    setChecks(prev =>
      prev.map(check =>
        check.id === checkId ? { ...check, status: newStatus } : check
      )
    );
    toast({
      title: "Status updated",
      description: "Error check status has been updated.",
    });
  };

  const getSeverityBadge = (severity: string) => {
    const variants = {
      critical: "bg-destructive/10 text-destructive border-destructive/20",
      warning: "bg-warning/10 text-warning border-warning/20",
      info: "bg-primary/10 text-primary border-primary/20",
    };
    return variants[severity as keyof typeof variants] || "bg-secondary";
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      new: "bg-primary/10 text-primary",
      reviewed: "bg-accent/10 text-accent",
      fixed: "bg-success/10 text-success",
      "false-positive": "bg-muted text-muted-foreground",
    };
    return variants[status as keyof typeof variants] || "bg-secondary";
  };

  const criticalCount = checks.filter(c => c.severity === "critical" && c.status === "new").length;
  const warningCount = checks.filter(c => c.severity === "warning" && c.status === "new").length;
  const totalNew = checks.filter(c => c.status === "new").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Error Checking</h1>
          <p className="text-muted-foreground">Automated validation for critical event setup errors</p>
        </div>
        <Button onClick={handleRunCheck}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Run Error Check
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6 border-destructive/20 bg-destructive/5">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Critical Errors</p>
            <XCircle className="h-5 w-5 text-destructive" />
          </div>
          <p className="text-2xl font-bold text-destructive">{criticalCount}</p>
          <p className="text-xs text-muted-foreground mt-1">Require immediate attention</p>
        </Card>
        <Card className="p-6 border-warning/20 bg-warning/5">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Warnings</p>
            <AlertTriangle className="h-5 w-5 text-warning" />
          </div>
          <p className="text-2xl font-bold text-warning">{warningCount}</p>
          <p className="text-xs text-muted-foreground mt-1">Should be reviewed</p>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">New Issues</p>
            <Shield className="h-5 w-5 text-primary" />
          </div>
          <p className="text-2xl font-bold text-foreground">{totalNew}</p>
          <p className="text-xs text-muted-foreground mt-1">Unreviewed</p>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Total Checks</p>
            <FileText className="h-5 w-5 text-accent" />
          </div>
          <p className="text-2xl font-bold text-foreground">{checks.length}</p>
          <p className="text-xs text-muted-foreground mt-1">All time</p>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <Select value={filterSeverity} onValueChange={setFilterSeverity}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by severity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Severities</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
            <SelectItem value="warning">Warning</SelectItem>
            <SelectItem value="info">Info</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="new">New</SelectItem>
            <SelectItem value="reviewed">Reviewed</SelectItem>
            <SelectItem value="fixed">Fixed</SelectItem>
            <SelectItem value="false-positive">False Positive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Error Checks List */}
      <div className="space-y-4">
        {filteredChecks.map((check) => (
          <Card
            key={check.id}
            className={`p-6 ${
              check.severity === "critical" && check.status === "new"
                ? "border-destructive/50 bg-destructive/5"
                : check.severity === "warning" && check.status === "new"
                ? "border-warning/50 bg-warning/5"
                : ""
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  {check.severity === "critical" ? (
                    <XCircle className="h-5 w-5 text-destructive" />
                  ) : check.severity === "warning" ? (
                    <AlertTriangle className="h-5 w-5 text-warning" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  )}
                  <h3 className="font-semibold text-foreground">{check.message}</h3>
                  <Badge className={getSeverityBadge(check.severity)}>
                    {check.severity.toUpperCase()}
                  </Badge>
                  <Badge className={getStatusBadge(check.status)}>
                    {check.status.replace("-", " ").toUpperCase()}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                  <span>Client: {check.clientName}</span>
                  <span>•</span>
                  <span>Category: {check.category}</span>
                  <span>•</span>
                  <span>Detected: {check.detectedAt}</span>
                </div>
                {check.details && (
                  <p className="text-sm text-muted-foreground mt-2">{check.details}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 pt-4 border-t border-border">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleUpdateStatus(check.id, "reviewed")}
                disabled={check.status === "reviewed" || check.status === "fixed"}
              >
                Mark as Reviewed
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleUpdateStatus(check.id, "fixed")}
                disabled={check.status === "fixed"}
              >
                Mark as Fixed
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleUpdateStatus(check.id, "false-positive")}
                disabled={check.status === "false-positive"}
              >
                Mark as False Positive
              </Button>
              <Button variant="outline" size="sm" className="ml-auto">
                <ExternalLink className="h-4 w-4 mr-2" />
                View Client Event
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Auto-Check Settings */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4 text-foreground">Auto-Check Configuration</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <p className="font-medium text-foreground">Run checks on event save</p>
              <p className="text-sm text-muted-foreground">
                Automatically validate events when clients save changes
              </p>
            </div>
            <Button variant="outline">Enable</Button>
          </div>
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <p className="font-medium text-foreground">Daily batch check</p>
              <p className="text-sm text-muted-foreground">
                Run comprehensive checks on all events daily at 2 AM
              </p>
            </div>
            <Button variant="outline">Configure</Button>
          </div>
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <p className="font-medium text-foreground">Email alerts for critical errors</p>
              <p className="text-sm text-muted-foreground">
                Notify specialists immediately when critical errors are detected
              </p>
            </div>
            <Button variant="outline">Enable</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}


