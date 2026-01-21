import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Zap, Calendar, Menu, X, PaintBucket } from "lucide-react";
import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/events", label: "Schedule" },
    { href: "/notices", label: "Notices" },
    { href: "/profile", label: "Profile" },
  ];

  const handleThemeChange = (theme: string) => {
    const root = document.documentElement;
    if (theme === "solar") {
      root.classList.add("theme-solar");
    } else {
      root.classList.remove("theme-solar");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary selection:text-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/5 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-md py-4 shadow-lg shadow-primary/5"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer group">
              <div className="p-2 bg-primary/20 rounded-lg group-hover:bg-primary/40 transition-colors border border-primary/30">
                <Zap className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
              </div>
              <span className="font-display font-bold text-xl tracking-wider text-foreground group-hover:text-glow transition-all">
                RITHI
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={`cursor-pointer text-sm uppercase tracking-widest hover:text-primary transition-colors ${
                    location === link.href
                      ? "text-primary font-bold text-glow"
                      : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}

            {/* Theme Toggle Demo */}
            <div className="flex gap-2 ml-4 border-l border-white/10 pl-4">
              <button
                onClick={() => handleThemeChange("default")}
                className="w-6 h-6 rounded-full bg-slate-900 border border-white/20 hover:scale-110 transition-transform"
                title="Dark Theme"
              />
              <button
                onClick={() => handleThemeChange("solar")}
                className="w-6 h-6 rounded-full bg-orange-100 border border-orange-500 hover:scale-110 transition-transform"
                title="Solar Theme"
              />
            </div>

            <Link href="/auth">
              <Button variant="ghost" className="text-muted-foreground hover:text-primary uppercase tracking-widest text-xs font-mono mr-2">
                Login
              </Button>
            </Link>
            <Link href="/register">
              <Button className="cyber-border bg-primary hover:bg-primary/90 text-white font-display uppercase tracking-widest rounded-none">
                Get Tickets
              </Button>
            </Link>
          </div>

          {/* Mobile Nav */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent className="border-l border-white/10 bg-black/95 backdrop-blur-xl">
                <div className="flex flex-col gap-8 mt-10">
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href}>
                      <span className="text-2xl font-display uppercase hover:text-primary transition-colors cursor-pointer">
                        {link.label}
                      </span>
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-24">{children}</main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-background py-12 mt-20">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="h-5 w-5 text-primary" />
              <span className="font-display font-bold text-lg">RITHI</span>
            </div>
            <p className="text-muted-foreground max-w-sm">
              The biggest technical and cultural convergence of the year.
              Innovation meets Imagination.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold mb-4 text-primary">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/events">
                  <span className="hover:text-white cursor-pointer">
                    Events
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/register">
                  <span className="hover:text-white cursor-pointer">
                    Registration
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/">
                  <span className="hover:text-white cursor-pointer">
                    Sponsors
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/admin">
                  <span className="hover:text-white cursor-pointer">
                    Admin
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/">
                  <span className="hover:text-white cursor-pointer">
                    Contact
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-4 text-primary">
              Connect
            </h4>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                X
              </div>
              <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                In
              </div>
              <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                Ig
              </div>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-12 pt-8 border-t border-white/5 text-center text-xs text-muted-foreground uppercase tracking-widest">
          © 2026 Rithi. All rights reserved
        </div>
      </footer>
    </div>
  );
}
