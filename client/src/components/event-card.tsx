import { Event } from "@/lib/mock-data";
import { Calendar, Clock, MapPin, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface EventCardProps {
  event: Event;
  onRegister: (event: Event) => void;
  isRegistered?: boolean;
}

export function EventCard({ event, onRegister, isRegistered = false }: EventCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      className="group relative h-full bg-card/40 border border-white/5 overflow-hidden flex flex-col hover:border-primary/50 transition-colors"
    >
      {/* Image Overlay */}
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
        <img 
          src={event.image} 
          alt={event.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute top-4 right-4 z-20">
          <span className="bg-black/60 backdrop-blur-md px-3 py-1 text-xs font-mono uppercase tracking-wider border border-white/10 rounded-full text-white">
            {event.category}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow relative z-20">
        <h3 className="text-xl font-display font-bold mb-2 text-white group-hover:text-primary transition-colors">
          {event.title}
        </h3>
        
        <div className="space-y-2 mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            <span>{event.startTime} - {event.endTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-secondary" />
            <span>{event.location}</span>
          </div>
        </div>

        <p className="text-sm text-gray-400 line-clamp-2 mb-6 flex-grow">
          {event.description}
        </p>

        <div className="mt-auto">
          <Button 
            className={`w-full font-display uppercase tracking-widest ${
              isRegistered 
                ? "bg-green-600/20 text-green-400 border border-green-500/50 hover:bg-green-600/30" 
                : "bg-primary/10 text-primary border border-primary/50 hover:bg-primary hover:text-white"
            }`}
            onClick={() => !isRegistered && onRegister(event)}
            disabled={isRegistered}
          >
            {isRegistered ? "Registered" : `Register ${event.price > 0 ? `($${event.price})` : "Free"}`}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
