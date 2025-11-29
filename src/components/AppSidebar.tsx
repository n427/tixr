import { LayoutDashboard, CheckSquare, FileText, BarChart3, Users, Settings, Calendar, TrendingUp, Mail, ListChecks, ShieldCheck } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

const clientItems = [
  { title: "Dashboard", url: "/client", icon: LayoutDashboard },
  { title: "Onboarding", url: "/client/onboarding", icon: CheckSquare },
  { title: "Event Details", url: "/client/event-details", icon: Calendar },
  { title: "Documents", url: "/client/documents", icon: FileText },
  { title: "Analytics", url: "/client/analytics", icon: BarChart3 },
];

const internalItems = [
  { title: "Dashboard", url: "/internal", icon: LayoutDashboard },
  { title: "Clients", url: "/internal/clients", icon: Users },
  { title: "Progress Tracking", url: "/internal/progress", icon: TrendingUp },
  { title: "Email Notifications", url: "/internal/notifications", icon: Mail },
  { title: "Task Customization", url: "/internal/tasks", icon: ListChecks },
  { title: "Error Checking", url: "/internal/errors", icon: ShieldCheck },
  { title: "Analytics", url: "/internal/analytics", icon: BarChart3 },
  { title: "Settings", url: "/internal/settings", icon: Settings },
];

export function AppSidebar({ type }: { type: "client" | "internal" }) {
  const { open } = useSidebar();
  const location = useLocation();
  const items = type === "client" ? clientItems : internalItems;

  return (
    <Sidebar collapsible="icon" className="border-r border-border">
      <SidebarContent>
        <div className="px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="text-xl font-bold text-primary">TIXR</div>
            {open && <div className="text-xl font-normal">STUDIO</div>}
          </div>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel>{type === "client" ? "Client Portal" : "Internal Portal"}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="flex items-center gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                      activeClassName="bg-sidebar-accent text-primary font-medium border-l-2 border-primary"
                    >
                      <item.icon className="h-4 w-4" />
                      {open && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
