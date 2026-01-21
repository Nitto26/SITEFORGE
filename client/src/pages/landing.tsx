import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Zap, ArrowRight, Shield, Globe, Cpu } from "lucide-react";
import heroImage from "@assets/generated_images/neon_abstract_tech_geometric_background.png";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden font-sans">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Nexus Background" 
          className="w-full h-full object-cover opacity-40 grayscale hover:grayscale-0 transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
      </div>

      <div className="container relative z-10 mx-auto px-6 h-screen flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs tracking-widest uppercase mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            System Online: March 2026
          </div>
          
          <h1 className="text-7xl md:text-9xl font-display font-black tracking-tighter leading-none mb-6">
            RITHI<br />
            <span className="text-primary text-glow">2026</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
            Enter the ultimate convergence of human creativity and machine intelligence. 
            The future is waiting for your digital signature.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex flex-col items-center gap-8"
        >
          <Link href="/auth">
            <Button size="lg" className="h-20 px-12 bg-primary hover:bg-primary/90 text-white font-display text-2xl tracking-[0.2em] rounded-none cyber-border group transition-all">
              INITIALIZE ACCESS
              <ArrowRight className="ml-4 h-8 w-8 group-hover:translate-x-2 transition-transform" />
            </Button>
          </Link>

          <div className="grid grid-cols-3 gap-12 pt-12 border-t border-white/5">
            <div className="flex flex-col items-center gap-2">
              <Shield className="h-6 w-6 text-primary/50" />
              <span className="text-[10px] uppercase tracking-widest font-mono text-muted-foreground">Secure Portal</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Globe className="h-6 w-6 text-primary/50" />
              <span className="text-[10px] uppercase tracking-widest font-mono text-muted-foreground">Global Node</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Cpu className="h-6 w-6 text-primary/50" />
              <span className="text-[10px] uppercase tracking-widest font-mono text-muted-foreground">Core Logic</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>
    </div>
  );
}
