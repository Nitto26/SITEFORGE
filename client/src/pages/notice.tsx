import { Layout } from "@/components/layout";
import { motion } from "framer-motion";
import { Bell, Info, AlertTriangle, Megaphone } from "lucide-react";

const NOTICES = [
  {
    id: 1,
    title: "Hackathon Registration Deadline Extended",
    content: "Due to high demand, we've extended the registration for 'Code the Future' by 24 hours.",
    date: "2026-03-10",
    type: "info",
    icon: Info,
    color: "text-blue-400"
  },
  {
    id: 2,
    title: "Venue Change: RoboWars",
    content: "RoboWars has been moved from the Outdoor Arena to the Main Auditorium for better visibility.",
    date: "2026-03-12",
    type: "warning",
    icon: AlertTriangle,
    color: "text-yellow-400"
  },
  {
    id: 3,
    title: "New Guest Speaker Announced",
    content: "We are thrilled to welcome Dr. Aris Thorne as our keynote speaker for the AI Workshop!",
    date: "2026-03-14",
    type: "announcement",
    icon: Megaphone,
    color: "text-primary"
  }
];

export default function NoticePage() {
  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-8">Latest <span className="text-primary">Notices</span></h1>
        
        <div className="space-y-6">
          {NOTICES.map((notice, index) => (
            <motion.div
              key={notice.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card/40 border border-white/10 p-6 cyber-border flex gap-6 items-start"
            >
              <div className={`p-3 bg-white/5 rounded-lg ${notice.color}`}>
                <notice.icon className="h-6 w-6" />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold">{notice.title}</h3>
                  <span className="text-xs font-mono text-muted-foreground uppercase">{notice.date}</span>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {notice.content}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
