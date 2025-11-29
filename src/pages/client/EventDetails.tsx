import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Loader2, Save } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function EventDetails() {
  const [formData, setFormData] = useState({
    eventName: "",
    description: "",
    venue: "",
    date: "",
    time: "",
    capacity: "",
    ticketPrice: "",
    additionalInfo: "",
  });

  const [isRewriting, setIsRewriting] = useState<string | null>(null);
  const [originalTexts, setOriginalTexts] = useState<Record<string, string>>({});

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const rewriteWithAI = async (field: string, currentText: string) => {
    if (!currentText.trim()) {
      toast({
        title: "No text to rewrite",
        description: "Please enter some text first before using AI rewrite.",
        variant: "destructive",
      });
      return;
    }

    setIsRewriting(field);
    setOriginalTexts((prev) => ({ ...prev, [field]: currentText }));

    // Simulate AI rewrite - in production, this would call an actual API
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mock AI improvement - make text more professional and engaging
    const improved = improveText(currentText);

    handleChange(field, improved);
    setIsRewriting(null);

    toast({
      title: "Text improved!",
      description: "Your text has been rewritten with AI assistance.",
    });
  };

  const improveText = (text: string): string => {
    // Simple mock improvement - in production, this would be an actual AI call
    let improved = text.trim();

    // Capitalize first letter
    improved = improved.charAt(0).toUpperCase() + improved.slice(1);

    // Add period if missing
    if (!improved.endsWith(".") && !improved.endsWith("!") && !improved.endsWith("?")) {
      improved += ".";
    }

    // Enhance common phrases
    improved = improved
      .replace(/\bi\b/gi, "I")
      .replace(/\bawesome\b/gi, "exceptional")
      .replace(/\bcool\b/gi, "impressive")
      .replace(/\breally good\b/gi, "outstanding")
      .replace(/\bvery good\b/gi, "excellent");

    // Make it more engaging
    if (improved.length < 50) {
      improved = improved.replace(/\.$/, " - an experience you won't want to miss.");
    }

    return improved;
  };

  const handleSave = () => {
    // In production, this would save to a backend
    toast({
      title: "Event details saved!",
      description: "Your event information has been saved successfully.",
    });
  };

  const textFields = [
    { key: "eventName", label: "Event Name", placeholder: "Enter your event name" },
    { key: "description", label: "Event Description", placeholder: "Describe your event...", isTextarea: true },
    { key: "venue", label: "Venue", placeholder: "Enter venue name and address" },
    { key: "additionalInfo", label: "Additional Information", placeholder: "Any additional details about your event...", isTextarea: true },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Event Details</h1>
        <p className="text-muted-foreground">Fill in your event information. Use AI to enhance your descriptions!</p>
      </div>

      <Card className="p-6">
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          {/* Basic Information */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">Basic Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Event Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleChange("date", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Event Time</Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => handleChange("time", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="capacity">Capacity</Label>
                <Input
                  id="capacity"
                  type="number"
                  placeholder="Maximum number of attendees"
                  value={formData.capacity}
                  onChange={(e) => handleChange("capacity", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ticketPrice">Ticket Price</Label>
                <Input
                  id="ticketPrice"
                  type="number"
                  placeholder="0.00"
                  step="0.01"
                  value={formData.ticketPrice}
                  onChange={(e) => handleChange("ticketPrice", e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Text Fields with AI Rewrite */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">Event Details</h2>
            
            {textFields.map((field) => (
              <div key={field.key} className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor={field.key}>{field.label}</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => rewriteWithAI(field.key, formData[field.key as keyof typeof formData])}
                    disabled={isRewriting === field.key || !formData[field.key as keyof typeof formData]}
                    className="gap-2"
                  >
                    {isRewriting === field.key ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Rewriting...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Rewrite with AI
                      </>
                    )}
                  </Button>
                </div>
                {field.isTextarea ? (
                  <Textarea
                    id={field.key}
                    placeholder={field.placeholder}
                    value={formData[field.key as keyof typeof formData]}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    className="min-h-[120px]"
                  />
                ) : (
                  <Input
                    id={field.key}
                    placeholder={field.placeholder}
                    value={formData[field.key as keyof typeof formData]}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                  />
                )}
                {originalTexts[field.key] && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      handleChange(field.key, originalTexts[field.key]);
                      setOriginalTexts((prev) => {
                        const newTexts = { ...prev };
                        delete newTexts[field.key];
                        return newTexts;
                      });
                    }}
                    className="text-xs text-muted-foreground"
                  >
                    Undo AI rewrite
                  </Button>
                )}
              </div>
            ))}
          </div>

          {/* Save Button */}
          <div className="flex justify-end pt-4 border-t">
            <Button onClick={handleSave} className="gap-2">
              <Save className="h-4 w-4" />
              Save Event Details
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}


