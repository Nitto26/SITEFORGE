import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Mock Data for the Fest
export type Event = {
  id: string;
  title: string;
  category: "Technical" | "Cultural" | "Gaming" | "Workshop";
  description: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  location: string;
  image: string;
  price: number;
};

export const EVENTS: Event[] = [
  {
    id: "1",
    title: "Hackathon: Code the Future",
    category: "Technical",
    description: "24-hour coding marathon to solve real-world problems. Bring your team and build the impossible.",
    date: "2026-03-15",
    startTime: "09:00",
    endTime: "21:00", // Ends next day logically, but for simple conflict check we'll keep it simple or handle overlap
    location: "Main Auditorium",
    image: "https://images.unsplash.com/photo-1504384308090-c54be3852f92?auto=format&fit=crop&q=80",
    price: 0,
  },
  {
    id: "2",
    title: "RoboWars",
    category: "Technical",
    description: "Battle of the bots. Watch custom-built robots fight for supremacy in the arena.",
    date: "2026-03-15",
    startTime: "14:00",
    endTime: "16:00",
    location: "Outdoor Arena",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80",
    price: 150,
  },
  {
    id: "3",
    title: "Neon Night Concert",
    category: "Cultural",
    description: "Electronic music festival featuring top DJs. Experience the lights and sound.",
    date: "2026-03-15",
    startTime: "19:00",
    endTime: "23:00",
    location: "Open Grounds",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80",
    price: 500,
  },
  {
    id: "4",
    title: "AI Workshop",
    category: "Workshop",
    description: "Hands-on session on Generative AI models. Learn to build your own agents.",
    date: "2026-03-16",
    startTime: "10:00",
    endTime: "13:00",
    location: "Lab 3",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80",
    price: 200,
  },
  {
    id: "5",
    title: "Battle of Bands",
    category: "Cultural",
    description: "University bands compete for the title of Best Sound.",
    date: "2026-03-16",
    startTime: "12:00",
    endTime: "15:00",
    location: "Main Stage",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80",
    price: 0,
  },
  {
    id: "6",
    title: "Cyber Gaming Tournament",
    category: "Gaming",
    description: "Valorant and CS2 tournament. 5v5 team battles.",
    date: "2026-03-16",
    startTime: "10:00",
    endTime: "16:00",
    location: "Gaming Hub",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80",
    price: 300,
  },
];

// Helper to parse time for comparison
export const parseTime = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

export const checkConflict = (eventA: Event, eventB: Event) => {
  if (eventA.date !== eventB.date) return false;
  
  const startA = parseTime(eventA.startTime);
  const endA = parseTime(eventA.endTime);
  const startB = parseTime(eventB.startTime);
  const endB = parseTime(eventB.endTime);

  return (startA < endB && endA > startB);
};
