import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Send, 
  Clock, 
  AlertCircle, 
  CheckCircle2,
  Settings,
  Bell
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

interface NotificationRule {
  id: string;
  name: string;
  trigger: string;
  enabled: boolean;
  recipients: string[];
  template: string;
  lastSent?: string;
  sentCount: number;
}

interface PendingNotification {
  id: number;
  clientName: string;
  clientEmail: string;
  specialist: string;
  reason: string;
  daysInactive: number;
  scheduledTime: string;
}

const notificationRules: NotificationRule[] = [
  {
    id: "1",
    name: "No Activity - 3 Days",
    trigger: "Client inactive for 3 days",
    enabled: true,
    recipients: ["client", "specialist"],
    template: "reminder-inactive-3days",
    lastSent: "2024-01-15",
    sentCount: 12,
  },
  {
    id: "2",
    name: "No Activity - 7 Days",
    trigger: "Client inactive for 7 days",
    enabled: true,
    recipients: ["client", "specialist"],
    template: "reminder-inactive-7days",
    lastSent: "2024-01-10",
    sentCount: 5,
  },
  {
    id: "3",
    name: "Task Stuck - 2 Days",
    trigger: "Task stuck for 2 days",
    enabled: true,
    recipients: ["client", "specialist"],
    template: "reminder-task-stuck",
    lastSent: "2024-01-16",
    sentCount: 8,
  },
  {
    id: "4",
    name: "Welcome Email",
    trigger: "New client onboarded",
    enabled: true,
    recipients: ["client"],
    template: "welcome-email",
    lastSent: "2024-01-17",
    sentCount: 24,
  },
  {
    id: "5",
    name: "Completion Reminder",
    trigger: "90% progress reached",
    enabled: false,
    recipients: ["client"],
    template: "completion-reminder",
    sentCount: 0,
  },
];

const pendingNotifications: PendingNotification[] = [
  {
    id: 1,
    clientName: "Festival Productions",
    clientEmail: "mary@festprod.com",
    specialist: "Mike Chen",
    reason: "No activity for 3 days",
    daysInactive: 3,
    scheduledTime: "2024-01-18 10:00 AM",
  },
  {
    id: 2,
    clientName: "Sports Arena LLC",
    clientEmail: "lisa@sportsarena.com",
    specialist: "Alex Martinez",
    reason: "Task stuck: Team Invites",
    daysInactive: 2,
    scheduledTime: "2024-01-18 2:00 PM",
  },
  {
    id: 3,
    clientName: "Tech Conference Co.",
    clientEmail: "tom@techconf.com",
    specialist: "Sarah Johnson",
    reason: "No activity for 7 days",
    daysInactive: 7,
    scheduledTime: "2024-01-18 9:00 AM",
  },
];

export default function EmailNotifications() {
  const [rules, setRules] = useState<NotificationRule[]>(notificationRules);
  const [pending, setPending] = useState<PendingNotification[]>(pendingNotifications);
  const [selectedTemplate, setSelectedTemplate] = useState("");

  const handleToggleRule = (id: string) => {
    setRules(prev =>
      prev.map(rule =>
        rule.id === id ? { ...rule, enabled: !rule.enabled } : rule
      )
    );
    toast({
      title: "Notification rule updated",
      description: "The notification rule has been toggled.",
    });
  };

  const handleSendNow = (notificationId: number) => {
    const notification = pending.find(n => n.id === notificationId);
    if (notification) {
      toast({
        title: "Email sent!",
        description: `Notification sent to ${notification.clientEmail}`,
      });
      setPending(prev => prev.filter(n => n.id !== notificationId));
    }
  };

  const handleSendBulk = () => {
    const count = pending.length;
    toast({
      title: "Bulk emails sent!",
      description: `Sent ${count} notification emails to clients and specialists.`,
    });
    setPending([]);
  };

  const handleSendTest = () => {
    toast({
      title: "Test email sent!",
      description: "Check your inbox for the test notification.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Email Notifications</h1>
          <p className="text-muted-foreground">Automated email nudges for unresponsive clients</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleSendTest}>
            <Mail className="h-4 w-4 mr-2" />
            Send Test Email
          </Button>
          <Button onClick={handleSendBulk} disabled={pending.length === 0}>
            <Send className="h-4 w-4 mr-2" />
            Send All Pending ({pending.length})
          </Button>
        </div>
      </div>

      {/* Pending Notifications */}
      {pending.length > 0 && (
        <Card className="p-6 border-warning/20 bg-warning/5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-warning" />
              <h2 className="text-xl font-semibold text-foreground">Pending Notifications</h2>
              <Badge variant="outline" className="border-warning text-warning">
                {pending.length}
              </Badge>
            </div>
          </div>
          <div className="space-y-3">
            {pending.map((notification) => (
              <div
                key={notification.id}
                className="p-4 bg-card border border-border rounded-lg flex items-center justify-between"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-semibold text-foreground">{notification.clientName}</h3>
                    <Badge variant="outline">{notification.reason}</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span>{notification.clientEmail}</span>
                    <span className="mx-2">•</span>
                    <span>Specialist: {notification.specialist}</span>
                    <span className="mx-2">•</span>
                    <span>{notification.daysInactive} days inactive</span>
                    <span className="mx-2">•</span>
                    <span>Scheduled: {notification.scheduledTime}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleSendNow(notification.id)}
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Now
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Notification Rules */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Automated Notification Rules</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Configure when and how notifications are sent
            </p>
          </div>
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Configure Templates
          </Button>
        </div>

        <div className="space-y-4">
          {rules.map((rule) => (
            <div
              key={rule.id}
              className="p-4 border border-border rounded-lg hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-foreground">{rule.name}</h3>
                    {rule.enabled ? (
                      <Badge className="bg-success/10 text-success">Active</Badge>
                    ) : (
                      <Badge variant="outline">Disabled</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{rule.trigger}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Recipients: </span>
                      <span className="text-foreground">
                        {rule.recipients.map(r => r.charAt(0).toUpperCase() + r.slice(1)).join(", ")}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Template: </span>
                      <span className="text-foreground">{rule.template}</span>
                    </div>
                    {rule.lastSent && (
                      <div>
                        <span className="text-muted-foreground">Last sent: </span>
                        <span className="text-foreground">{rule.lastSent}</span>
                      </div>
                    )}
                    <div>
                      <span className="text-muted-foreground">Total sent: </span>
                      <span className="text-foreground">{rule.sentCount}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={rule.enabled}
                      onCheckedChange={() => handleToggleRule(rule.id)}
                    />
                    <Label className="text-sm">{rule.enabled ? "Enabled" : "Disabled"}</Label>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Email Templates Preview */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4 text-foreground">Email Templates</h2>
        <div className="space-y-4">
          <div>
            <Label htmlFor="template-select">Preview Template</Label>
            <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
              <SelectTrigger id="template-select" className="mt-2">
                <SelectValue placeholder="Select a template to preview" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="reminder-inactive-3days">Reminder - Inactive 3 Days</SelectItem>
                <SelectItem value="reminder-inactive-7days">Reminder - Inactive 7 Days</SelectItem>
                <SelectItem value="reminder-task-stuck">Reminder - Task Stuck</SelectItem>
                <SelectItem value="welcome-email">Welcome Email</SelectItem>
                <SelectItem value="completion-reminder">Completion Reminder</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {selectedTemplate && (
            <div className="mt-4 p-4 bg-muted rounded-lg border border-border">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-foreground">Subject:</p>
                <p className="text-sm text-muted-foreground">
                  {selectedTemplate === "reminder-inactive-3days" && "Let's continue your event setup"}
                  {selectedTemplate === "reminder-inactive-7days" && "We're here to help you get started"}
                  {selectedTemplate === "reminder-task-stuck" && "Need help with your onboarding?"}
                  {selectedTemplate === "welcome-email" && "Welcome to TIXR Studio!"}
                  {selectedTemplate === "completion-reminder" && "You're almost done!"}
                </p>
                <p className="text-sm font-semibold text-foreground mt-4">Body:</p>
                <p className="text-sm text-muted-foreground whitespace-pre-line">
                  {selectedTemplate === "reminder-inactive-3days" &&
                    "Hi there,\n\nWe noticed you haven't logged in for a few days. Your event setup is waiting for you!\n\nContinue where you left off: [Link]\n\nNeed help? Reply to this email or schedule a call.\n\nBest,\nTIXR Team"}
                  {selectedTemplate === "reminder-inactive-7days" &&
                    "Hi there,\n\nIt's been a week since your last activity. We're here to help you complete your event setup.\n\nLet's schedule a quick call to get you back on track: [Link]\n\nBest,\nTIXR Team"}
                  {selectedTemplate === "reminder-task-stuck" &&
                    "Hi there,\n\nWe noticed you might be having trouble with [Task Name]. Our team is here to help!\n\nGet help: [Link]\n\nOr reply to this email and we'll assist you.\n\nBest,\nTIXR Team"}
                  {selectedTemplate === "welcome-email" &&
                    "Welcome to TIXR Studio!\n\nWe're excited to help you set up your event. Get started with your onboarding checklist.\n\n[Link to dashboard]\n\nBest,\nTIXR Team"}
                  {selectedTemplate === "completion-reminder" &&
                    "You're almost there!\n\nYou've completed 90% of your onboarding. Just a few more steps to go live!\n\nComplete your setup: [Link]\n\nBest,\nTIXR Team"}
                </p>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}


