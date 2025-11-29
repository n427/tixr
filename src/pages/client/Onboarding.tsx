import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle, PlayCircle, FileText, Calendar } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { MeetingBooking } from "@/components/MeetingBooking";
import { useWalkthrough } from "@/contexts/WalkthroughContext";

interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  category: string;
  hasWalkthrough: boolean;
}

const initialTasks: Task[] = [
  {
    id: "event-details",
    title: "Add Event Details",
    description: "Fill in basic information about your event including name, date, and venue",
    completed: true,
    category: "Setup",
    hasWalkthrough: false,
  },
  {
    id: "team-members",
    title: "Invite Team Members",
    description: "Add colleagues to collaborate on your event planning",
    completed: true,
    category: "Setup",
    hasWalkthrough: false,
  },
  {
    id: "training",
    title: "Book Training Session",
    description: "Schedule a live walkthrough with our onboarding specialists",
    completed: true,
    category: "Learning",
    hasWalkthrough: false,
  },
  {
    id: "analytics",
    title: "Explore Analytics",
    description: "Learn how to track ticket sales, revenue, and attendance for your events",
    completed: false,
    category: "Learning",
    hasWalkthrough: true,
  },
  {
    id: "financial",
    title: "Add Financial Information",
    description: "Complete payment and billing setup to enable ticket sales",
    completed: false,
    category: "Setup",
    hasWalkthrough: false,
  },
];

export default function Onboarding() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    // Load from localStorage if available, otherwise use initial tasks
    const saved = localStorage.getItem('onboarding-page-tasks');
    if (saved) {
      return JSON.parse(saved);
    }
    return initialTasks;
  });
  const [isMeetingOpen, setIsMeetingOpen] = useState(false);
  const { openWalkthrough, setOnComplete } = useWalkthrough();
  
  const completedCount = tasks.filter((t) => t.completed).length;
  const progress = (completedCount / tasks.length) * 100;

  // Listen for walkthrough completion and reset events
  useEffect(() => {
    const handleWalkthroughComplete = (event: CustomEvent) => {
      const completedTaskId = event.detail?.taskId;
      if (completedTaskId === "analytics") {
        handleTaskComplete(completedTaskId);
      }
    };

    const handleWalkthroughReset = (event: CustomEvent) => {
      const resetTaskId = event.detail?.taskId;
      if (resetTaskId === "analytics") {
        setTasks(prevTasks => {
          const updated = prevTasks.map(task =>
            task.id === "analytics" ? { ...task, completed: false } : task
          );
          localStorage.setItem('onboarding-page-tasks', JSON.stringify(updated));
          return updated;
        });
      }
    };

    window.addEventListener('walkthrough-completed', handleWalkthroughComplete as EventListener);
    window.addEventListener('walkthrough-reset', handleWalkthroughReset as EventListener);
    return () => {
      window.removeEventListener('walkthrough-completed', handleWalkthroughComplete as EventListener);
      window.removeEventListener('walkthrough-reset', handleWalkthroughReset as EventListener);
    };
  }, []);

  const handleStartWalkthrough = (taskId: string) => {
    // Set the completion callback before opening
    setOnComplete(() => {
      handleTaskComplete(taskId);
    });
    openWalkthrough(taskId);
  };

  const handleTaskComplete = (taskId: string) => {
    setTasks(prevTasks => {
      const updated = prevTasks.map(task =>
        task.id === taskId ? { ...task, completed: true } : task
      );
      // Save to localStorage
      localStorage.setItem('onboarding-page-tasks', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Onboarding Checklist</h1>
        <p className="text-muted-foreground">Complete these steps to get your event up and running</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="md:col-span-2 p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">Your Progress</h2>
              <span className="text-sm font-medium text-primary">{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-3" />
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>
                {completedCount} of {tasks.length} tasks completed
              </span>
              <span>{tasks.length - completedCount} remaining</span>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Need Help?</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Book a one-on-one training session with our specialists
            </p>
            <Button onClick={() => setIsMeetingOpen(true)} className="w-full">
              Book Training Session
            </Button>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        {tasks.map((task) => (
          <Card key={task.id} className="p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                {task.completed ? (
                  <CheckCircle2 className="h-6 w-6 text-success" />
                ) : (
                  <Circle className="h-6 w-6 text-muted-foreground" />
                )}
              </div>
              <div className="flex-1 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3
                        className={`text-lg font-semibold ${
                          task.completed ? "text-success line-through" : "text-foreground"
                        }`}
                      >
                        {task.title}
                      </h3>
                      <span className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded-full">
                        {task.category}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{task.description}</p>
                  </div>
                </div>
                {!task.completed && (
                  <div className="flex gap-2">
                    {task.hasWalkthrough && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleStartWalkthrough(task.id)}
                      >
                        <PlayCircle className="h-4 w-4 mr-2" />
                        Start Walkthrough
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      <FileText className="h-4 w-4 mr-2" />
                      View Guide
                    </Button>
                    <Button size="sm" className="ml-auto">
                      Complete Task
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <MeetingBooking
        open={isMeetingOpen}
        onOpenChange={setIsMeetingOpen}
      />
    </div>
  );
}
