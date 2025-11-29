import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { 
  GripVertical, 
  Plus, 
  Trash2, 
  Edit, 
  Save,
  X,
  Settings,
  Copy
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  enabled: boolean;
  hasWalkthrough: boolean;
  order: number;
  required: boolean;
}

const defaultTasks: Task[] = [
  {
    id: "event-details",
    title: "Add Event Details",
    description: "Fill in basic information about your event including name, date, and venue",
    category: "Setup",
    enabled: true,
    hasWalkthrough: false,
    order: 1,
    required: true,
  },
  {
    id: "team-members",
    title: "Invite Team Members",
    description: "Add colleagues to collaborate on your event planning",
    category: "Setup",
    enabled: true,
    hasWalkthrough: false,
    order: 2,
    required: false,
  },
  {
    id: "training",
    title: "Book Training Session",
    description: "Schedule a live walkthrough with our onboarding specialists",
    category: "Learning",
    enabled: true,
    hasWalkthrough: false,
    order: 3,
    required: false,
  },
  {
    id: "analytics",
    title: "Explore Analytics",
    description: "Learn how to track ticket sales, revenue, and attendance for your events",
    category: "Learning",
    enabled: true,
    hasWalkthrough: true,
    order: 4,
    required: false,
  },
  {
    id: "financial",
    title: "Add Financial Information",
    description: "Complete payment and billing setup to enable ticket sales",
    category: "Setup",
    enabled: true,
    hasWalkthrough: false,
    order: 5,
    required: true,
  },
];

export default function TaskCustomization() {
  const [tasks, setTasks] = useState<Task[]>(defaultTasks);
  const [editingTask, setEditingTask] = useState<string | null>(null);
  const [selectedClient, setSelectedClient] = useState<string>("default");
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTask, setNewTask] = useState<Partial<Task>>({
    title: "",
    description: "",
    category: "Setup",
    enabled: true,
    hasWalkthrough: false,
    required: false,
  });

  const handleMoveTask = (taskId: string, direction: "up" | "down") => {
    setTasks(prev => {
      const index = prev.findIndex(t => t.id === taskId);
      if (index === -1) return prev;
      
      const newIndex = direction === "up" ? index - 1 : index + 1;
      if (newIndex < 0 || newIndex >= prev.length) return prev;

      const newTasks = [...prev];
      [newTasks[index], newTasks[newIndex]] = [newTasks[newIndex], newTasks[index]];
      
      // Update order numbers
      return newTasks.map((task, i) => ({ ...task, order: i + 1 }));
    });
  };

  const handleToggleTask = (taskId: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId ? { ...task, enabled: !task.enabled } : task
      )
    );
    toast({
      title: "Task updated",
      description: "Task visibility has been updated.",
    });
  };

  const handleSaveTask = (taskId: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId ? { ...task, ...editingTask } : task
      )
    );
    setEditingTask(null);
    toast({
      title: "Task saved",
      description: "Task details have been updated.",
    });
  };

  const handleAddTask = () => {
    if (!newTask.title || !newTask.description) {
      toast({
        title: "Missing information",
        description: "Please fill in title and description.",
        variant: "destructive",
      });
      return;
    }

    const task: Task = {
      id: `task-${Date.now()}`,
      title: newTask.title!,
      description: newTask.description!,
      category: newTask.category || "Setup",
      enabled: newTask.enabled ?? true,
      hasWalkthrough: newTask.hasWalkthrough ?? false,
      order: tasks.length + 1,
      required: newTask.required ?? false,
    };

    setTasks(prev => [...prev, task]);
    setNewTask({
      title: "",
      description: "",
      category: "Setup",
      enabled: true,
      hasWalkthrough: false,
      required: false,
    });
    setIsAddingTask(false);
    toast({
      title: "Task added",
      description: "New task has been added to the checklist.",
    });
  };

  const handleDeleteTask = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (task?.required) {
      toast({
        title: "Cannot delete",
        description: "Required tasks cannot be deleted.",
        variant: "destructive",
      });
      return;
    }
    setTasks(prev => prev.filter(t => t.id !== taskId));
    toast({
      title: "Task deleted",
      description: "Task has been removed from the checklist.",
    });
  };

  const handleSaveTemplate = () => {
    toast({
      title: "Template saved",
      description: `Task configuration saved for ${selectedClient === "default" ? "default template" : "selected client"}.`,
    });
  };

  const handleCopyToClient = () => {
    toast({
      title: "Configuration copied",
      description: "Task configuration has been copied to selected client.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Task Customization</h1>
          <p className="text-muted-foreground">Customize onboarding tasks for each client</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedClient} onValueChange={setSelectedClient}>
            <SelectTrigger className="w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default">Default Template</SelectItem>
              <SelectItem value="acme">Acme Events Inc.</SelectItem>
              <SelectItem value="festival">Festival Productions</SelectItem>
              <SelectItem value="concert">Concert Masters</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={handleCopyToClient}>
            <Copy className="h-4 w-4 mr-2" />
            Copy to Client
          </Button>
          <Button onClick={handleSaveTemplate}>
            <Save className="h-4 w-4 mr-2" />
            Save Template
          </Button>
        </div>
      </div>

      {/* Add New Task */}
      {isAddingTask && (
        <Card className="p-6 border-primary/20 bg-primary/5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Add New Task</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsAddingTask(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Task Title</Label>
                <Input
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  placeholder="Enter task title"
                />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select
                  value={newTask.category}
                  onValueChange={(value) => setNewTask({ ...newTask, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Setup">Setup</SelectItem>
                    <SelectItem value="Learning">Learning</SelectItem>
                    <SelectItem value="Configuration">Configuration</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                placeholder="Enter task description"
                className="min-h-[80px]"
              />
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Switch
                  checked={newTask.hasWalkthrough}
                  onCheckedChange={(checked) => setNewTask({ ...newTask, hasWalkthrough: checked })}
                />
                <Label>Has Walkthrough</Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={newTask.required}
                  onCheckedChange={(checked) => setNewTask({ ...newTask, required: checked })}
                />
                <Label>Required</Label>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsAddingTask(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddTask}>
                Add Task
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Task List */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Onboarding Tasks</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Drag to reorder, click edit to modify
            </p>
          </div>
          <Button onClick={() => setIsAddingTask(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Task
          </Button>
        </div>

        <div className="space-y-3">
          {tasks.map((task, index) => (
            <div
              key={task.id}
              className={`p-4 border rounded-lg ${
                task.enabled ? "border-border bg-card" : "border-border/50 bg-muted/30 opacity-60"
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="flex flex-col gap-1 pt-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 cursor-move"
                    disabled={index === 0}
                    onClick={() => handleMoveTask(task.id, "up")}
                  >
                    <GripVertical className="h-4 w-4" />
                  </Button>
                </div>

                <div className="flex-1">
                  {editingTask === task.id ? (
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <Label>Title</Label>
                          <Input
                            value={task.title}
                            onChange={(e) => setEditingTask({ ...task, title: e.target.value })}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label>Category</Label>
                          <Select
                            value={task.category}
                            onValueChange={(value) => setEditingTask({ ...task, category: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Setup">Setup</SelectItem>
                              <SelectItem value="Learning">Learning</SelectItem>
                              <SelectItem value="Configuration">Configuration</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <Label>Description</Label>
                        <Textarea
                          value={task.description}
                          onChange={(e) => setEditingTask({ ...task, description: e.target.value })}
                          className="min-h-[80px]"
                        />
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={task.hasWalkthrough}
                            onCheckedChange={(checked) => setEditingTask({ ...task, hasWalkthrough: checked })}
                          />
                          <Label>Has Walkthrough</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={task.required}
                            onCheckedChange={(checked) => setEditingTask({ ...task, required: checked })}
                            disabled={task.required}
                          />
                          <Label>Required</Label>
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setEditingTask(null)}>
                          Cancel
                        </Button>
                        <Button onClick={() => handleSaveTask(task.id)}>
                          <Save className="h-4 w-4 mr-2" />
                          Save
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-foreground">{task.title}</span>
                            <Badge variant="outline">{task.category}</Badge>
                            {task.required && (
                              <Badge className="bg-primary/10 text-primary">Required</Badge>
                            )}
                            {task.hasWalkthrough && (
                              <Badge className="bg-accent/10 text-accent">Has Walkthrough</Badge>
                            )}
                            <span className="text-xs text-muted-foreground">Order: {task.order}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{task.description}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setEditingTask(task)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteTask(task.id)}
                            disabled={task.required}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mt-3">
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={task.enabled}
                            onCheckedChange={() => handleToggleTask(task.id)}
                          />
                          <Label className="text-sm">
                            {task.enabled ? "Enabled" : "Disabled"}
                          </Label>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}


