import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { EVENTS, Event } from "@/lib/mock-data";
import { EventCard } from "@/components/event-card";
import { RegistrationDialog } from "@/components/registration-dialog";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Star, Users } from "lucide-react";
import heroImage from "@assets/generated_images/neon_abstract_tech_geometric_background.png";

export default function Home() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [registeredEvents, setRegisteredEvents] = useState<Event[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleRegisterClick = (event: Event) => {
    setSelectedEvent(event);
    setIsDialogOpen(true);
  };

  const handleRegistrationComplete = (event: Event) => {
    setRegisteredEvents([...registeredEvents, event]);
    setIsDialogOpen(false);
  };

  const featuredEvents = EVENTS.slice(0, 3);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Hero Background"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background z-10" />
        </div>

        {/* Content */}
        <div className="container relative z-20 px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block py-1 px-3 border border-primary/50 rounded-full bg-primary/10 text-primary font-mono text-sm tracking-[0.2em] mb-6 uppercase backdrop-blur-md">
              March 15-17, 2026
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black leading-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-500">
              RITHI
              <br />
              <span className="text-stroke-primary text-primary">2026</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Where technology meets culture. Join 5000+ innovators, artists,
              and gamers for the ultimate 3-day experience.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="h-14 px-8 bg-primary hover:bg-primary/90 text-white font-display text-lg tracking-widest rounded-none min-w-[200px] cyber-border group"
              >
                Register Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 border-white/20 hover:bg-white/5 text-white font-display text-lg tracking-widest rounded-none min-w-[200px]"
              >
                View Schedule
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-24 relative bg-background">
        <div className="container mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl font-display font-bold mb-2">
                Featured <span className="text-primary">Events</span>
              </h2>
              <p className="text-muted-foreground">
                Don't miss the highlights of RITHIFest
              </p>
            </div>
            <Button
              variant="link"
              className="text-primary hidden md:flex items-center gap-2"
            >
              See Full Schedule <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onRegister={handleRegisterClick}
                isRegistered={registeredEvents.some((r) => r.id === event.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-white/5 bg-white/2">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div className="space-y-2">
              <div className="flex justify-center mb-4">
                <Users className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-4xl font-display font-bold text-white">
                5000+
              </h3>
              <p className="text-sm text-muted-foreground uppercase tracking-widest">
                Attendees
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-center mb-4">
                <Calendar className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-4xl font-display font-bold text-white">
                40+
              </h3>
              <p className="text-sm text-muted-foreground uppercase tracking-widest">
                Events
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-center mb-4">
                <Star className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-4xl font-display font-bold text-white">
                $20K
              </h3>
              <p className="text-sm text-muted-foreground uppercase tracking-widest">
                Prize Pool
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-center mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-4xl font-display font-bold text-white">
                20+
              </h3>
              <p className="text-sm text-muted-foreground uppercase tracking-widest">
                Speakers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Dialog */}
      {selectedEvent && (
        <RegistrationDialog
          event={selectedEvent}
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          registeredEvents={registeredEvents}
          onRegister={handleRegistrationComplete}
        />
      )}
    </Layout>
  );
}
