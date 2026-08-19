
'use client';

import Link from "next/link";
import { Instagram, Twitter, Dribbble, Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-white/5 pt-24 pb-12">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-6">
            <Link href="/" className="block group">
              <Logo size="md" />
            </Link>
            <p className="text-muted-foreground text-lg max-w-md">
              A premium creative design studio from Kenya. We build identities, systems, and visuals that help your brand stand out and speak boldly.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Instagram, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Dribbble, href: "#" },
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  className="h-12 w-12 glass rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-bold text-lg uppercase tracking-widest text-primary">Explore</h4>
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">Home</Link>
              <Link href="/projects" className="text-muted-foreground hover:text-foreground transition-colors">Portfolio</Link>
              <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">Our Studio</Link>
              <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">Hire Us</Link>
            </nav>
          </div>

          {/* Contacts */}
          <div className="space-y-6">
            <h4 className="font-bold text-lg uppercase tracking-widest text-primary">Contacts</h4>
            <div className="flex flex-col space-y-4">
              <a href="mailto:reinhardwere2@gmail.com" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="h-5 w-5 text-primary" />
                reinhardwere2@gmail.com
              </a>
              <a href="tel:+2450791846880" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                <Phone className="h-5 w-5 text-primary" />
                +245 0791846880
              </a>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary" />
                Nairobi, Kenya
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-muted-foreground">
          <p>© {currentYear} Reigny Graphics. Handcrafted with passion in Kenya.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
