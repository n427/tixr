import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { OnboardingChecklist } from "@/components/OnboardingChecklist";
import { InteractiveWalkthrough } from "@/components/InteractiveWalkthrough";
import { Outlet } from "react-router-dom";
import { useWalkthrough } from "@/contexts/WalkthroughContext";

export function ClientLayout() {
  const { isOpen, taskId, closeWalkthrough, completeWalkthrough } = useWalkthrough();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar type="client" />
        <main className="flex-1 flex flex-col">
          <header className="h-14 border-b border-border flex items-center px-6">
            <SidebarTrigger />
          </header>
          <div className="flex-1 p-6 overflow-auto">
            <Outlet />
          </div>
        </main>
      </div>
      <OnboardingChecklist />
      <InteractiveWalkthrough
        open={isOpen}
        onOpenChange={(open) => {
          if (!open) {
            closeWalkthrough();
          }
        }}
        taskId={taskId}
        onComplete={completeWalkthrough}
      />
    </SidebarProvider>
  );
}
