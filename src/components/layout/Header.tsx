
'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Briefcase, Home, Mail, Menu, Info, X 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/projects", label: "Portfolio", icon: Briefcase },
  { href: "/about", label: "Studio", icon: Info },
  { href: "/contact", label: "Contact", icon: Mail },
];

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4",
        isScrolled ? "py-4" : "py-10"
      )}
    >
      <div className={cn(
        "container mx-auto h-24 flex items-center justify-between px-10 rounded-full transition-all duration-500",
        isScrolled ? "glass shadow-2xl shadow-black/40" : "bg-transparent"
      )}>
        <Link href="/" className="group">
          <Logo size="md" showTagline={!isScrolled} className={cn("transition-all duration-500", isScrolled ? "scale-90" : "scale-110")} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all",
                pathname === item.href 
                  ? "bg-primary text-black" 
                  : "text-muted-foreground hover:text-white hover:bg-white/5"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild className="rounded-full px-10 h-14 bg-primary text-black font-black hover:scale-105 transition-transform">
            <Link href="/contact">Hire Us</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden h-14 w-14 glass rounded-full flex items-center justify-center text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-32 left-4 right-4 z-40 md:hidden"
          >
            <div className="glass rounded-[3rem] p-10 space-y-6 shadow-3xl">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-6 px-8 py-5 rounded-[2rem] text-2xl font-black transition-all",
                    pathname === item.href 
                      ? "bg-primary text-black" 
                      : "text-white hover:bg-white/5"
                  )}
                >
                  <item.icon className="h-8 w-8" />
                  {item.label}
                </Link>
              ))}
              <div className="pt-6 border-t border-white/10">
                <Button asChild className="w-full h-20 rounded-[2rem] bg-primary text-black font-black text-2xl">
                  <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Hire Our Studio</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
