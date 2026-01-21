import { Event, checkConflict, EVENTS } from "@/lib/mock-data";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { AlertTriangle, CheckCircle, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface RegistrationDialogProps {
  event: Event;
  isOpen: boolean;
  onClose: () => void;
  registeredEvents: Event[];
  onRegister: (event: Event) => void;
}

export function RegistrationDialog({ event, isOpen, onClose, registeredEvents, onRegister }: RegistrationDialogProps) {
  const [step, setStep] = useState<"form" | "confirm" | "success">("form");
  const [loading, setLoading] = useState(false);
  
  // Conflict Detection
  const conflicts = registeredEvents.filter(registered => 
    registered.id !== event.id && checkConflict(event, registered)
  );
  
  const hasConflict = conflicts.length > 0;

  const handleRegister = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    onRegister(event);
    setStep("success");
    toast({
      title: "Registration Successful",
      description: `You are now registered for ${event.title}`,
    });
  };

  const reset = () => {
    setStep("form");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && reset()}>
      <DialogContent className="sm:max-w-md bg-card border-white/10 text-card-foreground backdrop-blur-xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl uppercase tracking-wider text-primary">
            {step === "success" ? "All Set!" : "Register Event"}
          </DialogTitle>
          <DialogDescription>
             {event.title} • {event.startTime} - {event.endTime}
          </DialogDescription>
        </DialogHeader>

        {step === "form" && (
          <div className="space-y-6 py-4">
            {/* Conflict Warning */}
            {hasConflict && (
              <div className="bg-destructive/20 border border-destructive/50 p-4 rounded-md flex gap-3 items-start">
                <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-bold text-destructive text-sm uppercase">Schedule Conflict Detected</h4>
                  <p className="text-xs text-muted-foreground">
                    This event overlaps with:
                    <ul className="list-disc ml-4 mt-1">
                      {conflicts.map(c => (
                        <li key={c.id}>{c.title} ({c.startTime} - {c.endTime})</li>
                      ))}
                    </ul>
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="John Doe" className="bg-background/50 border-white/10" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="john@university.edu" className="bg-background/50 border-white/10" />
              </div>
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              <Button variant="outline" onClick={onClose} className="border-white/10 hover:bg-white/5">Cancel</Button>
              <Button 
                className={`${hasConflict ? "bg-destructive hover:bg-destructive/90" : "bg-primary hover:bg-primary/90"} text-white`}
                onClick={() => setStep("confirm")}
              >
                {hasConflict ? "Proceed Anyway" : "Next Step"}
              </Button>
            </DialogFooter>
          </div>
        )}

        {step === "confirm" && (
          <div className="py-4 space-y-4">
            <p className="text-center text-muted-foreground">
              Confirm your registration for <strong className="text-foreground">{event.title}</strong>?
              {event.price > 0 && <span className="block mt-2 text-xl font-bold text-primary">Fee: ${event.price}</span>}
            </p>
            <DialogFooter>
              <Button variant="outline" onClick={() => setStep("form")}>Back</Button>
              <Button onClick={handleRegister} disabled={loading} className="bg-primary hover:bg-primary/90 min-w-[120px]">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Confirm"}
              </Button>
            </DialogFooter>
          </div>
        )}

        {step === "success" && (
          <div className="py-8 flex flex-col items-center justify-center text-center space-y-4">
            <div className="h-16 w-16 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 mb-2">
              <CheckCircle className="h-8 w-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold">See you there!</h3>
              <p className="text-muted-foreground text-sm mt-2">
                A confirmation email has been sent to you.
              </p>
            </div>
            <Button onClick={reset} className="mt-4 w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold">
              Done
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
