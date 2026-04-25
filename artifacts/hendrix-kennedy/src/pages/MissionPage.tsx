import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, HeartHandshake, ShieldCheck } from "lucide-react";

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

const values = [
  { name: "Compassion", description: "Meeting people where they are with empathy and care." },
  { name: "Empowerment", description: "Equipping individuals with tools to build their own future." },
  { name: "Integrity", description: "Operating with transparency, honesty, and accountability." },
  { name: "Community", description: "Strengthening the fabric that holds families and neighborhoods together." },
  { name: "Transformation", description: "Believing in the capacity for real, lasting change in every life." },
  { name: "Hope", description: "Carrying a steadfast belief that a better tomorrow is possible." },
];

export default function MissionPage() {
  return (
    <>
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="max-w-3xl mx-auto text-center mb-20">
            <Leaf className="w-10 h-10 mx-auto text-primary mb-6" />
            <h1 className="text-5xl md:text-6xl font-serif mb-6">Our Mission</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              To strengthen individuals, families, and communities by providing essential resources, life-skills education, empowerment programs, and pathways to sustainable success.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              {
                title: "Mission",
                delay: 0.1,
                text: "To strengthen individuals, families, and communities by providing essential resources, life-skills education, empowerment programs, and pathways to sustainable success.",
              },
              {
                title: "Vision",
                delay: 0.2,
                text: "To build thriving communities where every person has access to the tools, resources, confidence, and support needed to live with dignity, purpose, and economic stability.",
              },
              {
                title: "Purpose",
                delay: 0.3,
                text: "We serve as a bridge between crisis and stability by helping people move from survival mode into growth, healing, and self-sufficiency.",
              },
            ].map(({ title, delay, text }) => (
              <FadeIn key={title} delay={delay}>
                <Card className="h-full border-none shadow-md bg-accent/30 rounded-[2rem] hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <CardTitle className="font-serif text-2xl text-primary">{title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/80 leading-relaxed">{text}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif">Our Core Values</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              These six principles guide every decision we make and every person we serve.
            </p>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <FadeIn key={value.name} delay={i * 0.08}>
                <div className="bg-white rounded-[2rem] p-8 shadow-md hover:shadow-xl transition-shadow duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary grid place-items-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <span className="font-serif font-bold text-lg">{value.name[0]}</span>
                  </div>
                  <h3 className="font-serif text-xl mb-2">{value.name}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{value.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="rounded-[2.5rem] bg-stone-100 p-8 md:p-12 shadow-inner border border-border">
              <div className="space-y-8 text-center">
                <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 text-primary grid place-items-center">
                  <HeartHandshake className="w-10 h-10" />
                </div>
                <p className="font-serif text-2xl italic text-foreground/80 leading-relaxed">
                  "Meeting immediate needs while cultivating long-term transformation through service, support, and opportunity."
                </p>
                <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
                  <div>
                    <p className="font-serif text-3xl text-primary font-bold">501(c)3</p>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mt-2">Status</p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl text-primary font-bold">4</p>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mt-2">Service Areas</p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl text-primary font-bold">6</p>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mt-2">Core Values</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm mb-6 text-primary font-semibold">
              <ShieldCheck className="w-4 h-4" /> 501(c)(3) Certified Public Charity
            </div>
            <h2 className="text-4xl md:text-5xl font-serif mb-6">A bridge between crisis and stability.</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              The Hendrix-Kennedy Foundation is committed to helping people heal from hardship, build practical skills, and rise into sustainable success. We believe that with the right support, every individual has the capacity to transform their circumstances.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link href="/services">
                <Button size="lg" className="rounded-full font-semibold px-8 hover:scale-105 transition-transform duration-200">
                  See Our Services
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="rounded-full font-semibold px-8 hover:scale-105 transition-transform duration-200">
                  Contact Us
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
