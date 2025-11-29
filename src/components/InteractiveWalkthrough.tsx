import { useState, useEffect } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate, useLocation } from "react-router-dom";

interface WalkthroughStep {
  title: string;
  description: string;
  tip?: string;
  targetElement?: string;
  route?: string;
  spotlightPadding?: number;
}

interface InteractiveWalkthroughProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  taskId: string;
  onComplete?: () => void;
}

const walkthroughSteps: Record<string, WalkthroughStep[]> = {
  analytics: [
    {
      title: "Welcome to Analytics",
      description: "Let's explore your event analytics dashboard. We'll walk you through the key features step by step.",
      route: "/client/analytics",
      tip: "Check your analytics daily to stay on top of your event metrics"
    },
    {
      title: "Ticket Sales Overview",
      description: "At the top, you'll see your total ticket sales. This updates in real-time as tickets are purchased.",
      route: "/client/analytics",
      targetElement: "[data-metric='tickets-sold']",
      spotlightPadding: 16,
      tip: "Set goals for each metric to track your progress"
    },
    {
      title: "Revenue Tracking",
      description: "Monitor your total revenue here. This is the total amount generated from all ticket sales.",
      route: "/client/analytics",
      targetElement: "[data-metric='revenue']",
      spotlightPadding: 16,
      tip: "Compare revenue across different time periods"
    },
    {
      title: "Attendance Insights",
      description: "See how many people have checked in to your event. This helps you understand actual attendance vs ticket sales.",
      route: "/client/analytics",
      targetElement: "[data-metric='attendance']",
      spotlightPadding: 16
    },
    {
      title: "Sales Chart",
      description: "The sales chart shows your ticket sales over time. Look for trends and identify peak selling periods.",
      route: "/client/analytics",
      targetElement: "[data-chart='sales']",
      spotlightPadding: 20,
      tip: "Use this data to optimize your marketing campaigns"
    },
    {
      title: "You're All Set!",
      description: "You now know how to use the analytics dashboard. Start exploring your data and making data-driven decisions.",
      route: "/client/analytics",
      tip: "Remember: Analytics update in real-time"
    }
  ]
};

export function InteractiveWalkthrough({ open, onOpenChange, taskId, onComplete }: InteractiveWalkthroughProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [highlightedElement, setHighlightedElement] = useState<HTMLElement | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const steps = walkthroughSteps[taskId] || [];
  const progress = ((currentStep + 1) / steps.length) * 100;

  // Reset to step 0 when opened and navigate to first step's route
  useEffect(() => {
    if (open && steps.length > 0) {
      setCurrentStep(0);
      const firstStep = steps[0];
      // Navigate to the first step's route if it exists and we're not already there
      if (firstStep.route && location.pathname !== firstStep.route) {
        navigate(firstStep.route);
      }
    } else {
      setHighlightedElement(null);
    }
  }, [open, steps, navigate, location.pathname]);

  useEffect(() => {
    if (!open || steps.length === 0) return;

    const step = steps[currentStep];
    if (!step) return;
    
    const findAndHighlightElement = () => {
      if (step.targetElement) {
        const element = document.querySelector(step.targetElement) as HTMLElement;
        if (element) {
          setHighlightedElement(element);
          // Small delay to ensure element is rendered
          setTimeout(() => {
            element.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 100);
        } else {
          setHighlightedElement(null);
        }
      } else {
        setHighlightedElement(null);
      }
    };
    
    // Navigate to the correct route if needed
    if (step.route && location.pathname !== step.route) {
      navigate(step.route);
      // Wait for navigation and DOM update, then try to find element
      // Retry a few times in case elements take time to render
      let retries = 0;
      const maxRetries = 5;
      const retryInterval = 300;
      
      const tryFindElement = () => {
        if (retries < maxRetries) {
          const element = document.querySelector(step.targetElement || '') as HTMLElement;
          if (element || !step.targetElement) {
            findAndHighlightElement();
          } else {
            retries++;
            setTimeout(tryFindElement, retryInterval);
          }
        } else {
          findAndHighlightElement();
        }
      };
      
      setTimeout(tryFindElement, 500);
    } else {
      // If no navigation needed, highlight immediately (with small delay for DOM)
      setTimeout(findAndHighlightElement, 100);
    }
  }, [currentStep, open, steps, navigate, location.pathname]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    setCurrentStep(0);
    setHighlightedElement(null);
    onOpenChange(false);
    // Call the onComplete callback if provided
    if (onComplete) {
      onComplete();
    }
  };

  if (!steps.length) return null;

  const step = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;

  // Calculate spotlight position
  const getSpotlightStyle = () => {
    if (!highlightedElement) return {};
    
    const rect = highlightedElement.getBoundingClientRect();
    const padding = step.spotlightPadding || 12;
    
    return {
      top: rect.top - padding,
      left: rect.left - padding,
      width: rect.width + padding * 2,
      height: rect.height + padding * 2,
    };
  };

  // Calculate overlay mask to create clear area for highlighted element
  const getOverlayMask = () => {
    if (!highlightedElement || !step) return {};
    
    const rect = highlightedElement.getBoundingClientRect();
    const padding = step.spotlightPadding || 12;
    
    // Create a polygon that excludes the highlighted area
    const x1 = Math.max(0, rect.left - padding);
    const y1 = Math.max(0, rect.top - padding);
    const x2 = Math.min(window.innerWidth, rect.left + rect.width + padding);
    const y2 = Math.min(window.innerHeight, rect.top + rect.height + padding);
    
    return {
      clipPath: `polygon(
        0% 0%, 
        0% 100%, 
        ${x1}px 100%, 
        ${x1}px ${y1}px, 
        ${x2}px ${y1}px, 
        ${x2}px ${y2}px, 
        ${x1}px ${y2}px, 
        ${x1}px 100%, 
        100% 100%, 
        100% 0%
      )`
    };
  };

  // Calculate dialog position to avoid blocking highlighted elements
  const getDialogPosition = () => {
    if (!highlightedElement) {
      return "bottom-8 left-1/2 -translate-x-1/2 translate-y-0 top-auto";
    }
    
    const rect = highlightedElement.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;
    const dialogHeight = 400; // Approximate dialog height
    const dialogWidth = 500; // Max dialog width
    
    // If element is in top half, position dialog at bottom
    if (rect.top < viewportHeight / 2) {
      return "bottom-8 left-1/2 -translate-x-1/2 translate-y-0 top-auto";
    }
    // If element is in bottom half, position dialog at top
    else {
      return "top-8 left-1/2 -translate-x-1/2 translate-y-0 bottom-auto";
    }
  };

  return (
    <>
      {/* Overlay with spotlight */}
      {open && (
        <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 9998 }}>
          {/* Overlay with cutout for highlighted element */}
          <div 
            className="absolute inset-0 bg-black/20 transition-all duration-500"
            style={highlightedElement ? getOverlayMask() : {}}
          />
          {/* Highlighted element border */}
          {highlightedElement && (
            <div
              className="absolute transition-all duration-500 ease-out rounded-lg pointer-events-auto"
              style={getSpotlightStyle()}
            >
              <div className="absolute inset-0 rounded-lg ring-4 ring-primary" />
            </div>
          )}
        </div>
      )}

      {/* Walkthrough Dialog - Always on top */}
      <div className="walkthrough-dialog-wrapper">
        <Dialog open={open} onOpenChange={onOpenChange} modal={true}>
          <DialogContent 
            className={cn(
              "sm:max-w-[500px] pointer-events-auto shadow-2xl [&>button]:hidden",
              getDialogPosition()
            )}
            style={{ zIndex: 9999 }}
            onInteractOutside={(e) => e.preventDefault()}
          >
          <div className="absolute right-4 top-4 z-10">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onOpenChange(false)}
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="pt-6 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Step {currentStep + 1} of {steps.length}</span>
                <span>{Math.round(progress)}% complete</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">{step.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              
              {step.tip && (
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                  <p className="text-sm">
                    <span className="font-semibold text-primary">💡 Tip: </span>
                    <span className="text-foreground">{step.tip}</span>
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 0}
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>
              
              <div className="flex gap-1">
                {steps.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentStep(index)}
                    className={cn(
                      "h-2 rounded-full transition-all",
                      index === currentStep
                        ? "w-8 bg-primary"
                        : "w-2 bg-muted hover:bg-muted-foreground/30"
                    )}
                    aria-label={`Go to step ${index + 1}`}
                  />
                ))}
              </div>

              <Button onClick={handleNext}>
                {isLastStep ? "Complete" : "Next"}
                {!isLastStep && <ChevronRight className="h-4 w-4 ml-2" />}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      </div>
      <style>{`
        .walkthrough-dialog-wrapper [data-radix-dialog-overlay] {
          display: none !important;
        }
      `}</style>
    </>
  );
}
