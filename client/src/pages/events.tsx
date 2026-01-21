import { Layout } from "@/components/layout";
import { EVENTS, Event } from "@/lib/mock-data";
import { EventCard } from "@/components/event-card";
import { RegistrationDialog } from "@/components/registration-dialog";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function EventsPage() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [registeredEvents, setRegisteredEvents] = useState<Event[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleRegisterClick = (event: Event) => {
    setSelectedEvent(event);
    setIsDialogOpen(true);
  };

  const handleRegistrationComplete = (event: Event) => {
    setRegisteredEvents([...registeredEvents, event]);
    setIsDialogOpen(false);
  };

  // Group events by date
  const eventsByDate = EVENTS.reduce((acc, event) => {
    if (!acc[event.date]) acc[event.date] = [];
    acc[event.date].push(event);
    return acc;
  }, {} as Record<string, Event[]>);

  const dates = Object.keys(eventsByDate).sort();
  const defaultTab = dates[0];

  const filteredEvents = (events: Event[]) => {
    if (!searchQuery) return events;
    return events.filter(e => 
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      e.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Event <span className="text-primary">Schedule</span></h1>
            <p className="text-muted-foreground max-w-lg">
              Browse our diverse lineup of workshops, competitions, and performances.
            </p>
          </div>
          
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search events..." 
              className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-muted-foreground/50 focus:border-primary/50 transition-colors"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <Tabs defaultValue={defaultTab} className="w-full">
          <TabsList className="mb-8 w-full md:w-auto bg-white/5 border border-white/10 p-1">
            {dates.map((date, index) => (
              <TabsTrigger 
                key={date} 
                value={date}
                className="flex-1 md:flex-none font-display uppercase tracking-wide data-[state=active]:bg-primary data-[state=active]:text-white"
              >
                Day {index + 1} ({new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })})
              </TabsTrigger>
            ))}
          </TabsList>

          {dates.map((date) => (
            <TabsContent key={date} value={date} className="mt-0 space-y-8 animate-in fade-in-50 slide-in-from-bottom-4 duration-500">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredEvents(eventsByDate[date]).map((event) => (
                  <EventCard 
                    key={event.id} 
                    event={event} 
                    onRegister={handleRegisterClick}
                    isRegistered={registeredEvents.some(r => r.id === event.id)}
                  />
                ))}
                
                {filteredEvents(eventsByDate[date]).length === 0 && (
                  <div className="col-span-full py-20 text-center text-muted-foreground bg-white/5 rounded-lg border border-white/5 border-dashed">
                    No events found matching your search.
                  </div>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>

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
      </div>
    </Layout>
  );
}
