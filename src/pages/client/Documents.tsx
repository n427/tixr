import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileText, Search, Video, BookOpen, Download, ExternalLink } from "lucide-react";
import { DocumentViewer } from "@/components/DocumentViewer";

const documents = [
  {
    id: 1,
    title: "Getting Started Guide",
    type: "PDF",
    category: "Guide",
    description: "Complete overview of the Tixr platform",
    icon: FileText,
    size: "2.4 MB",
  },
  {
    id: 2,
    title: "Event Setup Tutorial",
    type: "Video",
    category: "Tutorial",
    description: "Step-by-step video walkthrough",
    icon: Video,
    duration: "12:30",
  },
  {
    id: 3,
    title: "Analytics Dashboard Overview",
    type: "PDF",
    category: "Guide",
    description: "Understanding your event metrics",
    icon: BookOpen,
    size: "1.8 MB",
  },
  {
    id: 4,
    title: "Payment Processing Setup",
    type: "Video",
    category: "Tutorial",
    description: "Configuring your financial settings",
    icon: Video,
    duration: "8:45",
  },
  {
    id: 5,
    title: "Team Collaboration Guide",
    type: "PDF",
    category: "Guide",
    description: "Managing team members and permissions",
    icon: FileText,
    size: "1.2 MB",
  },
  {
    id: 6,
    title: "Best Practices",
    type: "PDF",
    category: "Guide",
    description: "Tips for successful event management",
    icon: BookOpen,
    size: "3.1 MB",
  },
];

export default function Documents() {
  const [selectedDoc, setSelectedDoc] = useState<typeof documents[0] | null>(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  const handleOpenDocument = (doc: typeof documents[0]) => {
    setSelectedDoc(doc);
    setIsViewerOpen(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Document Hub</h1>
        <p className="text-muted-foreground">Access training materials, guides, and resources</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search documents..." className="pl-10" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {documents.map((doc) => (
          <Card key={doc.id} className="p-6 hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <doc.icon className="h-6 w-6 text-primary" />
                </div>
                <span className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded-full">
                  {doc.category}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">{doc.title}</h3>
                <p className="text-sm text-muted-foreground">{doc.description}</p>
                <div className="flex items-center text-xs text-muted-foreground">
                  <span className="font-medium">{doc.type}</span>
                  <span className="mx-2">•</span>
                  <span>{doc.type === "Video" ? doc.duration : doc.size}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={() => handleOpenDocument(doc)}
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Open
                </Button>
                {doc.type === "PDF" && (
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <DocumentViewer
        open={isViewerOpen}
        onOpenChange={setIsViewerOpen}
        document={selectedDoc}
      />
    </div>
  );
}
