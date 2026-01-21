import { Layout } from "@/components/layout";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Calendar,
  MapPin,
  ShieldCheck,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function ProfilePage() {
  // Mock User Data
  const user = {
    name: "Alex Rivera",
    email: "alex.r@university.edu",
    id: "NEX-8821",
    role: "Student / Developer",
    joined: "January 2026",
    location: "Block A, Room 402",
  };

  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="col-span-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-card/40 border border-white/10 p-8 text-center cyber-border"
            >
              <div className="relative inline-block mb-6">
                <Avatar className="h-32 w-32 border-4 border-primary/20">
                  <AvatarImage src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80" />
                  <AvatarFallback>AR</AvatarFallback>
                </Avatar>
                <div className="absolute bottom-1 right-1 bg-primary p-1.5 rounded-full border-2 border-background">
                  <ShieldCheck className="h-4 w-4 text-white" />
                </div>
              </div>

              <h2 className="text-2xl font-display font-bold text-white mb-1">
                {user.name}
              </h2>
              <p className="text-primary font-mono text-sm uppercase tracking-widest mb-4">
                {user.role}
              </p>

              <div className="space-y-3 text-sm text-muted-foreground text-left border-t border-white/5 pt-6 mt-6">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4" />
                  <span>{user.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4" />
                  <span>Joined {user.joined}</span>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full mt-8 border-white/10 hover:bg-white/5 gap-2"
              >
                <Settings className="h-4 w-4" /> Edit Profile
              </Button>

              <Button
                onClick={() => (window.location.href = "/admin")}
                className="w-full mt-4 bg-primary/20 text-primary border-primary/30 hover:bg-primary/30 gap-2"
              >
                <ShieldCheck className="h-4 w-4" /> Admin Panel
              </Button>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card/40 border border-white/10 p-8 cyber-border"
            >
              <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
                <span className="w-2 h-6 bg-primary inline-block" />
                Your Registrations
              </h3>

              <div className="space-y-4">
                <div className="p-4 bg-white/5 border border-white/5 rounded-none flex justify-between items-center group hover:border-primary/50 transition-colors">
                  <div>
                    <h4 className="font-bold group-hover:text-primary transition-colors">
                      Hackathon: Code the Future
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      March 15 • 09:00 - 21:00 • Main Auditorium
                    </p>
                  </div>
                  <span className="text-xs font-mono py-1 px-3 bg-green-500/10 text-green-400 border border-green-500/20 uppercase">
                    Confirmed
                  </span>
                </div>
                <div className="p-4 bg-white/5 border border-white/5 rounded-none flex justify-between items-center group hover:border-primary/50 transition-colors">
                  <div>
                    <h4 className="font-bold group-hover:text-primary transition-colors">
                      AI Workshop
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      March 16 • 10:00 - 13:00 • Lab 3
                    </p>
                  </div>
                  <span className="text-xs font-mono py-1 px-3 bg-green-500/10 text-green-400 border border-green-500/20 uppercase">
                    Confirmed
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card/40 border border-white/10 p-8 cyber-border"
            >
              <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
                <span className="w-2 h-6 bg-secondary inline-block" />
                RITHI Pass
              </h3>
              <div className="relative overflow-hidden p-6 bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10">
                <div className="flex justify-between items-start mb-12">
                  <div className="font-display font-black text-2xl tracking-tighter italic">
                    RITHI<span className="text-primary">PASS</span>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] uppercase tracking-[0.2em] opacity-50">
                      Member Since
                    </div>
                    <div className="font-mono text-sm">2026</div>
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] opacity-50 mb-1">
                      Pass Holder
                    </div>
                    <div className="font-display text-xl uppercase">
                      {user.name}
                    </div>
                  </div>
                  <div className="bg-white p-2 w-16 h-16">
                    <div className="w-full h-full bg-black flex items-center justify-center text-[8px] text-white">
                      QR CODE
                    </div>
                  </div>
                </div>
                {/* Decorative circles */}
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-secondary/10 rounded-full blur-3xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
