import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { FileText, CheckCircle2 } from "lucide-react";

interface DocumentViewerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  document: {
    title: string;
    type: string;
    category: string;
    description: string;
  } | null;
}

const documentContent: Record<string, any> = {
  "Getting Started Guide": {
    sections: [
      {
        title: "Welcome to Tixr Studio",
        content: "Tixr Studio is your complete event management platform. This guide will walk you through the essential features to get your first event up and running."
      },
      {
        title: "Creating Your First Event",
        steps: [
          "Navigate to the Events section in the dashboard",
          "Click 'Create New Event' button",
          "Fill in basic event details (name, date, venue)",
          "Set up ticket types and pricing",
          "Configure payment settings",
          "Preview and publish your event"
        ]
      },
      {
        title: "Key Features",
        items: [
          "Real-time analytics and reporting",
          "Customizable ticket types",
          "Automated email notifications",
          "Mobile-responsive check-in",
          "Team collaboration tools"
        ]
      }
    ]
  },
  "Analytics Dashboard Overview": {
    sections: [
      {
        title: "Understanding Your Metrics",
        content: "The analytics dashboard provides real-time insights into your event performance, ticket sales, and attendee engagement."
      },
      {
        title: "Key Metrics",
        items: [
          "Ticket Sales: Track total sales and revenue in real-time",
          "Attendance Rate: Monitor check-ins vs. tickets sold",
          "Revenue Breakdown: View sales by ticket type and date",
          "Demographics: Understand your audience composition",
          "Traffic Sources: See where your attendees come from"
        ]
      },
      {
        title: "Exporting Reports",
        steps: [
          "Select the metrics you want to export",
          "Choose your date range",
          "Select export format (CSV, PDF, Excel)",
          "Click 'Generate Report'",
          "Download will begin automatically"
        ]
      }
    ]
  },
  "Team Collaboration Guide": {
    sections: [
      {
        title: "Managing Your Team",
        content: "Tixr Studio makes it easy to collaborate with your team members and manage permissions effectively."
      },
      {
        title: "Adding Team Members",
        steps: [
          "Go to Settings > Team",
          "Click 'Invite Team Member'",
          "Enter their email address",
          "Assign a role (Admin, Manager, or Staff)",
          "Send invitation"
        ]
      },
      {
        title: "Role Permissions",
        items: [
          "Admin: Full access to all features and settings",
          "Manager: Can create/edit events, view analytics",
          "Staff: Can check-in attendees, view basic reports",
          "Custom: Define specific permissions per team member"
        ]
      }
    ]
  }
};

export function DocumentViewer({ open, onOpenChange, document }: DocumentViewerProps) {
  if (!document) return null;

  const content = documentContent[document.title] || {
    sections: [
      {
        title: document.title,
        content: document.description
      }
    ]
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh]">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <DialogTitle className="text-xl">{document.title}</DialogTitle>
              <p className="text-sm text-muted-foreground mt-1">{document.category}</p>
            </div>
          </div>
        </DialogHeader>
        
        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="space-y-6 py-4">
            {content.sections.map((section: any, index: number) => (
              <div key={index} className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground">{section.title}</h3>
                
                {section.content && (
                  <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                )}
                
                {section.steps && (
                  <ol className="space-y-2 ml-4">
                    {section.steps.map((step: string, stepIndex: number) => (
                      <li key={stepIndex} className="flex items-start gap-2">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-medium">
                          {stepIndex + 1}
                        </span>
                        <span className="text-muted-foreground pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                )}
                
                {section.items && (
                  <ul className="space-y-2">
                    {section.items.map((item: string, itemIndex: number) => (
                      <li key={itemIndex} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                
                {index < content.sections.length - 1 && <Separator className="mt-6" />}
              </div>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
