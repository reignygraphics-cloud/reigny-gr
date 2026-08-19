
'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle2, Users, Lightbulb, Laptop, Briefcase, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const principles = [
  { icon: Lightbulb, title: "Strategic Thinking", description: "Every design choice is purposeful, aligning with your brand's goals and vision." },
  { icon: Users, title: "Collaborative Spirit", description: "We work closely with you, combining our expertise with your insights for the best results." },
  { icon: Laptop, title: "Creative Craftsmanship", description: "A deep love for the craft, ensuring every detail is polished and pixel-perfect." },
];

export default function AboutPage() {
  const aboutImage1 = PlaceHolderImages.find(img => img.id === 'about-1');
  const aboutImage2 = PlaceHolderImages.find(img => img.id === 'about-2');

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="container relative z-10 px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Badge variant="outline" className="text-primary border-primary/20">The Studio</Badge>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-black tracking-tighter font-headline"
            >
              Design with <br />
              <span className="text-primary italic">Purpose & Passion</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground md:text-xl font-body max-w-2xl mx-auto"
            >
              We believe great design is born from a blend of strategic thinking, collaboration, and a genuine love for the craft.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 border-t border-white/5">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative aspect-[4/5] rounded-[3rem] overflow-hidden glass border-white/10"
            >
              {aboutImage1 && (
                <Image
                  src={aboutImage1.imageUrl}
                  alt="Workspace"
                  fill
                  className="object-cover"
                  data-ai-hint="LAPTOP ON OFFICE TABLE"
                />
              )}
            </motion.div>
            <div className="space-y-8">
              <h2 className="text-4xl font-bold font-headline">Reigniting Brands Since 2018</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Founded by Reinhard Were, Reigny Graphics is a Kenyan creative design studio known for striking, modern designs. We partner with businesses to tell their unique stories in a crowded marketplace, helping them connect with their audience in a meaningful way.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/5">
                <div>
                  <div className="text-4xl font-bold text-primary mb-1">250+</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Projects Done</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-1">120+</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Happy Clients</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section className="py-24 bg-secondary/10">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center space-y-4 mb-16">
            <Badge variant="outline" className="text-primary border-primary/20">Our Process</Badge>
            <h2 className="text-4xl font-bold font-headline">The Reigny Principles</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {principles.map((p, i) => (
              <motion.div 
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass p-10 rounded-[2.5rem] border-white/5 space-y-6"
              >
                <div className="h-14 w-14 rounded-2xl bg-primary flex items-center justify-center">
                  <p.icon className="h-7 w-7 text-background" />
                </div>
                <h3 className="text-2xl font-bold font-headline">{p.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{p.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 order-2 md:order-1">
              <h2 className="text-4xl font-bold font-headline">Our Mission</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                To empower African brands through visual identities that are not only beautiful but also strategic and emotionally resonant. We envision a world where creative craftsmanship meets commercial success.
              </p>
              <div className="space-y-4">
                {[
                  "Visual storytelling at its core",
                  "Obsession with pixel perfection",
                  "User-centric design solutions",
                  "Strategic brand positioning"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                    <span className="font-bold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative aspect-video md:aspect-square rounded-[3rem] overflow-hidden glass border-white/10 order-1 md:order-2"
            >
              {aboutImage2 && (
                <Image
                  src={aboutImage2.imageUrl}
                  alt="Process"
                  fill
                  className="object-cover"
                  data-ai-hint="design sketches"
                />
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
