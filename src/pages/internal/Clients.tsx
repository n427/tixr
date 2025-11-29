import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Plus, Search, Filter, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AddClientDialog } from "@/components/AddClientDialog";

const clients = [
  {
    id: 1,
    name: "Acme Events Inc.",
    contact: "john@acmeevents.com",
    role: "Event Organizer",
    progress: 80,
    specialist: "Sarah Johnson",
    eventType: "Conference",
    status: "Active",
    lastMeeting: "2024-01-15",
  },
  {
    id: 2,
    name: "Festival Productions",
    contact: "mary@festprod.com",
    role: "Festival Manager",
    progress: 45,
    specialist: "Mike Chen",
    eventType: "Festival",
    status: "Needs Follow-up",
    lastMeeting: "2024-01-10",
  },
  {
    id: 3,
    name: "Concert Masters",
    contact: "david@concertmasters.com",
    role: "Venue Manager",
    progress: 95,
    specialist: "Emma Davis",
    eventType: "Concert",
    status: "Almost Done",
    lastMeeting: "2024-01-16",
  },
  {
    id: 4,
    name: "Sports Arena LLC",
    contact: "lisa@sportsarena.com",
    role: "Operations Director",
    progress: 30,
    specialist: "Alex Martinez",
    eventType: "Sports",
    status: "Getting Started",
    lastMeeting: "2024-01-12",
  },
];

export default function Clients() {
  const [searchQuery, setSearchQuery] = useState("");
  const [clientList, setClientList] = useState(clients);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const handleClientAdded = (newClient: any) => {
    setClientList([...clientList, newClient]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Client Management</h1>
          <p className="text-muted-foreground">Track and manage all client onboarding journeys</p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Client
        </Button>
      </div>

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
        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" />
          Filter
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {clientList.map((client) => (
          <Card key={client.id} className="p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-semibold text-foreground">{client.name}</h3>
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-medium ${
                      client.status === "Active"
                        ? "bg-success/10 text-success"
                        : client.status === "Needs Follow-up"
                        ? "bg-warning/10 text-warning"
                        : client.status === "Almost Done"
                        ? "bg-primary/10 text-primary"
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {client.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{client.contact}</p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                  <DropdownMenuItem>Send Email</DropdownMenuItem>
                  <DropdownMenuItem>Schedule Meeting</DropdownMenuItem>
                  <DropdownMenuItem>Edit Client</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Role</p>
                <p className="text-sm font-medium text-foreground">{client.role}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Event Type</p>
                <p className="text-sm font-medium text-foreground">{client.eventType}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Specialist</p>
                <p className="text-sm font-medium text-foreground">{client.specialist}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Last Meeting</p>
                <p className="text-sm font-medium text-foreground">
                  {new Date(client.lastMeeting).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Onboarding Progress</span>
                <span className="font-medium text-foreground">{client.progress}%</span>
              </div>
              <Progress value={client.progress} className="h-2" />
            </div>
          </Card>
        ))}
      </div>

      <AddClientDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onClientAdded={handleClientAdded}
      />
    </div>
  );
}
