
'use client';

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, Star, Brush, Layers, BookOpen, 
  Palette, BarChart, Package, CreditCard, PenTool, 
  CheckCircle2, Briefcase, Users, Laptop, Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  projects, services, pricingPackages, testimonials 
} from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import React, { useState } from "react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, any> = {
  Brush, Layers, BookOpen, Palette, BarChart, Package, CreditCard, PenTool
};

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const categories = ['All', 'Logos', 'Posters', 'Branding', 'Social Media', 'Illustrations'];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex items-center justify-center pt-20 overflow-hidden hero-glow">
        <div className="absolute inset-0 z-0">
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/30 rounded-full blur-[120px]"
          />
        </div>

        <div className="container relative z-10 px-4 md:px-6">
          <div className="flex flex-col items-center text-center space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Badge className="px-6 py-2 bg-white/5 border-primary/20 text-primary uppercase tracking-widest text-xs font-bold backdrop-blur-md">
                Est. 2018 • Kenyan Creative Agency
              </Badge>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter font-headline"
            >
              Creative Designs That <br />
              <span className="text-primary italic">Elevate Brands</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="max-w-2xl text-muted-foreground md:text-xl font-body leading-relaxed"
            >
              We help businesses grow through stunning visuals, bold branding, and futuristic creative solutions that instantly capture attention.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-6"
            >
              <Button asChild size="lg" className="h-16 px-12 text-lg rounded-full bg-primary text-black font-black hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,208,0,0.3)]">
                <Link href="/projects">
                  View Portfolio <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-16 px-12 text-lg rounded-full glass hover:bg-white/5 transition-all font-bold">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </motion.div>
          </div>
        </div>
        
        {/* Floating Design Elements */}
        <div className="hidden lg:block absolute bottom-10 left-10 animate-bounce delay-100">
           <Zap className="text-primary/20 h-24 w-24" />
        </div>
        <div className="hidden lg:block absolute top-40 right-10 animate-pulse">
           <Palette className="text-primary/10 h-32 w-32" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 glass border-y border-white/5">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { label: "Years Experience", value: "5+", icon: Star },
              { label: "Projects Done", value: "250+", icon: Briefcase },
              { label: "Happy Clients", value: "120+", icon: Users },
              { label: "Design Awards", value: "12", icon: Badge },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="flex justify-center mb-4">
                  <stat.icon className="h-8 w-8 text-primary group-hover:scale-110 transition-transform" />
                </div>
                <div className="text-4xl md:text-5xl font-black font-headline mb-1">{stat.value}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest font-bold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 relative">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-20">
            <Badge variant="outline" className="mb-4 text-primary border-primary/20">Our Expertise</Badge>
            <h2 className="text-4xl md:text-6xl font-black font-headline mb-6">Premium Branding Services</h2>
            <p className="max-w-2xl text-muted-foreground md:text-lg">
              Crafting visual identities that don't just exist, but dominate.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, i) => {
              const Icon = iconMap[service.iconName] || Layers;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card className="glass-card h-full p-8 border-white/5 group hover:border-primary/50">
                    <div className="h-14 w-14 rounded-2xl bg-primary flex items-center justify-center mb-8 group-hover:rotate-6 transition-transform">
                      <Icon className="h-7 w-7 text-black" />
                    </div>
                    <CardTitle className="text-2xl font-headline mb-4">{service.title}</CardTitle>
                    <CardDescription className="text-muted-foreground leading-relaxed mb-8">{service.description}</CardDescription>
                    <Button variant="link" className="p-0 text-primary group-hover:pl-2 transition-all">
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Gallery */}
      <section className="py-32 bg-secondary/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <div className="space-y-4">
              <Badge variant="outline" className="text-primary border-primary/20">Selected Work</Badge>
              <h2 className="text-4xl md:text-6xl font-black font-headline">The Portfolio</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={activeFilter === cat ? "default" : "outline"}
                  onClick={() => setActiveFilter(cat)}
                  className={cn(
                    "rounded-full px-8 font-bold transition-all",
                    activeFilter === cat ? "bg-primary text-black" : "glass border-white/10 hover:bg-white/5"
                  )}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const img = PlaceHolderImages.find(i => i.id === project.imageId);
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    key={project.id}
                    className="group relative aspect-square overflow-hidden rounded-[2.5rem] glass-card"
                  >
                    {img && (
                      <Image
                        src={img.imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        data-ai-hint={img.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                      <Badge className="w-fit mb-4 bg-primary text-black font-black">{project.category}</Badge>
                      <h3 className="text-3xl font-black font-headline mb-2">{project.title}</h3>
                      <p className="text-sm text-white/70 mb-6 line-clamp-2">{project.description}</p>
                      <Button asChild variant="link" className="p-0 text-primary w-fit">
                        <Link href="/projects">View Case Study</Link>
                      </Button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-32">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-20">
            <Badge variant="outline" className="mb-4 text-primary border-primary/20">Transparent Pricing</Badge>
            <h2 className="text-4xl md:text-6xl font-black font-headline mb-6">Design Packages</h2>
            <p className="max-w-2xl mx-auto text-muted-foreground">Premium design solutions for every stage of your business.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPackages.map((pkg, i) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className={cn(
                  "h-full glass-card p-10 flex flex-col border-white/5 transition-all duration-500",
                  pkg.isPopular ? "border-primary/40 scale-105 bg-primary/5" : "hover:border-primary/20"
                )}>
                  <div className="mb-10">
                    <h3 className="text-2xl font-black font-headline mb-4">{pkg.name}</h3>
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-bold text-muted-foreground">KES</span>
                      <span className="text-5xl font-black text-primary">{pkg.price}</span>
                    </div>
                  </div>
                  <div className="space-y-5 flex-grow mb-10">
                    {pkg.features.map((feature, j) => (
                      <div key={j} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button 
                    className={cn(
                      "w-full h-14 rounded-full font-black text-lg transition-transform hover:scale-105",
                      pkg.isPopular ? "bg-primary text-black" : "bg-white/10 text-white hover:bg-white/20"
                    )}
                  >
                    Select Plan
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-primary/5 border-y border-white/5">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black font-headline">Client Love</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass p-10 rounded-[3rem] relative"
              >
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-primary text-primary" />)}
                </div>
                <p className="text-xl italic font-medium leading-relaxed mb-10 text-white/90">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-black text-lg">{t.name}</div>
                    <div className="text-primary text-xs font-bold uppercase tracking-widest">{t.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="container px-4 md:px-6">
          <div className="glass p-16 md:p-32 rounded-[4rem] text-center border-primary/20 bg-gradient-to-br from-primary/10 to-transparent">
            <h2 className="text-5xl md:text-8xl font-black font-headline mb-10 leading-none">
              Let's Build Your <br />
              <span className="text-primary">Bold Future</span>
            </h2>
            <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl mb-14 font-medium">
              Ready to redefine your brand with cutting-edge design? Connect with our studio today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Button asChild size="lg" className="h-20 px-14 text-xl rounded-full bg-primary text-black font-black shadow-3xl shadow-primary/20 hover:scale-105 transition-transform">
                <Link href="/contact">Start Your Project</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-20 px-14 text-xl rounded-full glass border-primary/30 hover:bg-primary/5 transition-all font-bold">
                <a href="https://wa.me/2540791846880" target="_blank" rel="noopener noreferrer">
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
