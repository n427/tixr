import { useState, useEffect } from "react";
import { CheckCircle2, Circle, ChevronRight, ChevronDown, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { useLocation } from "react-router-dom";

interface ChecklistTask {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  category: string;
}

const tasks: ChecklistTask[] = [
  {
    id: "event-details",
    title: "Add Event Details",
    description: "Fill in basic information about your event",
    completed: false,
    category: "Setup",
  },
  {
    id: "team-members",
    title: "Invite Team Members",
    description: "Add colleagues to collaborate on your event",
    completed: false,
    category: "Setup",
  },
  {
    id: "training",
    title: "Book Training Session",
    description: "Schedule a walkthrough with our specialists",
    completed: false,
    category: "Learning",
  },
  {
    id: "analytics",
    title: "Explore Analytics",
    description: "Visit the analytics page to understand your data",
    completed: false,
    category: "Learning",
  },
  {
    id: "financial-info",
    title: "Add Financial Information",
    description: "Complete payment and billing setup",
    completed: false,
    category: "Setup",
  },
];

export function OnboardingChecklist() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  
  // Load completed tasks from localStorage
  const [taskList, setTaskList] = useState(() => {
    const saved = localStorage.getItem('onboarding-tasks');
    const loadedTasks = saved ? JSON.parse(saved) : tasks;
    // Check if analytics was completed via walkthrough
    const analyticsCompleted = localStorage.getItem('analytics-walkthrough-completed') === 'true';
    return loadedTasks.map((task: ChecklistTask) => 
      task.id === "analytics" ? { ...task, completed: analyticsCompleted } : task
    );
  });

  const completedCount = taskList.filter((t) => t.completed).length;
  const progress = (completedCount / taskList.length) * 100;

  // Listen for walkthrough completion and reset
  useEffect(() => {
    const handleWalkthroughComplete = (event: CustomEvent) => {
      const completedTaskId = event.detail?.taskId;
      if (completedTaskId === "analytics") {
        setTaskList(prevTasks => {
          const updated = prevTasks.map((task: ChecklistTask) => 
            task.id === "analytics" ? { ...task, completed: true } : task
          );
          localStorage.setItem('onboarding-tasks', JSON.stringify(updated));
          localStorage.setItem('analytics-walkthrough-completed', 'true');
          return updated;
        });
      }
    };

    const handleWalkthroughReset = (event: CustomEvent) => {
      const resetTaskId = event.detail?.taskId;
      if (resetTaskId === "analytics") {
        setTaskList(prevTasks => {
          const updated = prevTasks.map((task: ChecklistTask) => 
            task.id === "analytics" ? { ...task, completed: false } : task
          );
          localStorage.setItem('onboarding-tasks', JSON.stringify(updated));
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

  // Auto-complete tasks based on route (excluding analytics)
  useEffect(() => {
    let updated = false;
    const newTaskList = taskList.map((task) => {
      if (task.completed) return task;
      
      // Auto-complete based on routes (analytics is excluded - must be completed via walkthrough)
      if (task.id === "event-details" && location.pathname === '/client/dashboard') {
        updated = true;
        return { ...task, completed: true };
      }
      return task;
    });

    if (updated) {
      setTaskList(newTaskList);
      localStorage.setItem('onboarding-tasks', JSON.stringify(newTaskList));
    }
  }, [location.pathname, taskList]);

  const toggleTask = (taskId: string) => {
    const newTaskList = taskList.map((task) => {
      if (task.id === taskId) {
        // If toggling analytics, ensure it can be toggled but we'll reset it on next load
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTaskList(newTaskList);
    localStorage.setItem('onboarding-tasks', JSON.stringify(newTaskList));
  };

  if (!isOpen) return null;

  return (
    <div
      className={cn(
        "fixed right-6 bottom-6 bg-card border border-border rounded-lg shadow-lg transition-all",
        isMinimized ? "w-80" : "w-96"
      )}
    >
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={() => setIsMinimized(!isMinimized)}
          >
            {isMinimized ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
          <h3 className="font-semibold text-card-foreground">Getting Started</h3>
        </div>
        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsOpen(false)}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      {!isMinimized && (
        <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {completedCount} of {taskList.length} completed
              </span>
              <span className="font-medium text-primary">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="space-y-2">
            {taskList.map((task) => (
              <button
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className={cn(
                  "w-full text-left p-3 rounded-lg border transition-all hover:border-primary/50",
                  task.completed ? "bg-success/5 border-success/20" : "bg-card border-border"
                )}
              >
                <div className="flex items-start gap-3">
                  {task.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={cn(
                          "font-medium text-sm",
                          task.completed ? "text-success line-through" : "text-card-foreground"
                        )}
                      >
                        {task.title}
                      </span>
                      <span className="text-xs text-muted-foreground px-2 py-0.5 bg-secondary rounded-full">
                        {task.category}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{task.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
