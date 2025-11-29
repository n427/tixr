import { createContext, useContext, useState, ReactNode } from "react";

interface WalkthroughContextType {
  isOpen: boolean;
  taskId: string;
  openWalkthrough: (taskId: string) => void;
  closeWalkthrough: () => void;
  completeWalkthrough: () => void;
  resetWalkthrough: (taskId: string) => void;
  onComplete?: () => void;
  setOnComplete: (callback: (() => void) | undefined) => void;
}

const WalkthroughContext = createContext<WalkthroughContextType | undefined>(undefined);

export function WalkthroughProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [taskId, setTaskId] = useState("");
  const [onComplete, setOnCompleteCallback] = useState<(() => void) | undefined>(undefined);

  const openWalkthrough = (id: string) => {
    setTaskId(id);
    setIsOpen(true);
  };

  const closeWalkthrough = () => {
    setIsOpen(false);
  };

  const completeWalkthrough = () => {
    setIsOpen(false);
    // Dispatch custom event for analytics walkthrough completion
    if (taskId === "analytics") {
      window.dispatchEvent(new CustomEvent('walkthrough-completed', { 
        detail: { taskId: 'analytics' } 
      }));
    }
    if (onComplete) {
      onComplete();
      setOnCompleteCallback(undefined);
    }
  };

  const setOnComplete = (callback: (() => void) | undefined) => {
    setOnCompleteCallback(callback);
  };

  const resetWalkthrough = (taskId: string) => {
    // Clear localStorage flags
    if (taskId === "analytics") {
      localStorage.removeItem('analytics-walkthrough-completed');
      
      // Update onboarding page tasks
      const saved = localStorage.getItem('onboarding-page-tasks');
      if (saved) {
        const tasks = JSON.parse(saved);
        const updated = tasks.map((task: any) => 
          task.id === "analytics" ? { ...task, completed: false } : task
        );
        localStorage.setItem('onboarding-page-tasks', JSON.stringify(updated));
      }
      
      // Update sidebar checklist
      const checklistSaved = localStorage.getItem('onboarding-tasks');
      if (checklistSaved) {
        const tasks = JSON.parse(checklistSaved);
        const updated = tasks.map((task: any) => 
          task.id === "analytics" ? { ...task, completed: false } : task
        );
        localStorage.setItem('onboarding-tasks', JSON.stringify(updated));
      }
      
      // Dispatch reset event
      window.dispatchEvent(new CustomEvent('walkthrough-reset', { 
        detail: { taskId: 'analytics' } 
      }));
    }
  };

  return (
    <WalkthroughContext.Provider
      value={{
        isOpen,
        taskId,
        openWalkthrough,
        closeWalkthrough,
        completeWalkthrough,
        resetWalkthrough,
        onComplete,
        setOnComplete,
      }}
    >
      {children}
    </WalkthroughContext.Provider>
  );
}

export function useWalkthrough() {
  const context = useContext(WalkthroughContext);
  if (context === undefined) {
    throw new Error("useWalkthrough must be used within a WalkthroughProvider");
  }
  return context;
}

