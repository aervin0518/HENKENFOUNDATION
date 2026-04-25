import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Quote, MapPin } from "lucide-react";
import founderPortrait from "@assets/IMG_9175_1777134807246.JPG";
import founderCasual from "@assets/IMG_9173_1777134807245.JPG";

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

const stats = [
  { value: "501(c)(3)", label: "Public Charity" },
  { value: "2021", label: "Year Founded" },
  { value: "4", label: "Service Areas" },
  { value: "6", label: "Core Values" },
];

export default function AboutPage() {
  return (
    <>
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">
          <FadeIn>
            <div className="relative">
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5]">
                <img
                  src={founderPortrait}
                  alt="Angela Hendrix, Founder of the Hendrix-Kennedy Foundation"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 md:-right-8 bg-white rounded-[1.5rem] shadow-xl px-6 py-4 border border-border max-w-[220px]">
                <p className="font-serif text-lg font-semibold text-foreground leading-tight">Angela Hendrix</p>
                <p className="text-sm text-muted-foreground mt-1">Founder & Executive Director</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="pt-4 lg:pt-8">
            <p className="text-primary font-semibold tracking-wider uppercase text-sm mb-4">About the Foundation</p>
            <h1 className="text-4xl md:text-5xl font-serif mb-6">A bridge between crisis and stability.</h1>
            <div className="mb-6 pl-5 border-l-4 border-primary/40">
              <Quote className="w-5 h-5 text-primary/50 mb-2" />
              <p className="font-serif text-xl italic text-foreground/80 leading-relaxed">
                "Meeting immediate needs while cultivating long-term transformation through service, support, and opportunity."
              </p>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              The Hendrix-Kennedy Foundation is committed to helping people heal from hardship, build practical skills, and rise into sustainable success. We believe that with the right support, every individual has the capacity to transform their circumstances.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Founded in 2021 and headquartered in Humble, Texas, we extend our reach into Arkansas and beyond — serving families and individuals at every stage of their journey toward healing and stability.
            </p>
            <div className="flex items-center gap-3 text-muted-foreground mb-8">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <span>Humble, Texas • Arkansas Outreach</span>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-8 pb-8 border-b border-border">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-2xl text-primary font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-4 flex-wrap">
              <Link href="/contact">
                <Button size="lg" className="rounded-full font-semibold px-8 hover:scale-105 transition-transform duration-200">
                  Get in Touch
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="rounded-full font-semibold px-8 hover:scale-105 transition-transform duration-200">
                  Our Services
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-accent/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            <FadeIn className="lg:col-span-2">
              <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-square max-w-sm mx-auto">
                <img
                  src={founderCasual}
                  alt="Angela Hendrix, Founder"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.15} className="lg:col-span-3">
              <p className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Leadership</p>
              <h2 className="text-3xl md:text-4xl font-serif mb-5">Led by someone who understands the journey.</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Angela Hendrix founded the Hendrix-Kennedy Foundation with a vision born from lived experience and a deep calling to serve. She built this organization to be exactly what she knew communities needed — practical, dignified, and rooted in genuine care.
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                <div>
                  <p className="font-serif font-semibold text-foreground">Angela Hendrix</p>
                  <p className="text-sm text-muted-foreground">Founder & Executive Director, Hendrix-Kennedy Foundation</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-20 bg-stone-900 text-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <ShieldCheck className="w-10 h-10 mx-auto text-primary mb-6" />
            <h2 className="text-3xl md:text-4xl font-serif">Tax-Exempt Status</h2>
            <p className="mt-4 text-stone-400 max-w-xl mx-auto">
              All donations to the Hendrix-Kennedy Foundation are tax-deductible to the full extent of the law.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="max-w-2xl mx-auto bg-stone-800 rounded-[2rem] border border-stone-700 overflow-hidden shadow-xl">
              {[
                { label: "Organization", value: "Hendrix-Kennedy Foundation" },
                { label: "Employer ID (EIN)", value: "87-2695187", mono: true },
                { label: "Status", value: "501(c)(3) Public Charity" },
                { label: "Effective Date", value: "September 21, 2021" },
                { label: "Contribution Deductibility", value: "Yes", highlight: true },
              ].map(({ label, value, mono, highlight }) => (
                <div key={label} className="flex justify-between items-center px-8 py-5 border-b border-stone-700 last:border-0">
                  <span className="text-stone-400 text-sm">{label}</span>
                  <span className={`font-medium text-right ${mono ? "font-mono text-sm" : ""} ${highlight ? "text-primary" : "text-stone-100"}`}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
