import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Quote, MapPin, ArrowRight } from "lucide-react";
import founderPortrait from "@assets/IMG_9171.JPG";
import founderCasual from "@assets/IMG_9173_1777134807245.JPG";
import founderStanding from "@assets/Screenshot_20250628_122546_Photos.jpg";
import communityPhoto1 from "@assets/20250405_090244_1777142522268.jpg";
import communityPhoto2 from "@assets/20250405_090256_1777142522269.jpg";
import communityPhoto3 from "@assets/20250405_090309_1777142522269.jpg";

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

      <section className="py-24 bg-accent/30 relative overflow-hidden">
        {/* Oversized ghost text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <p className="font-serif font-bold text-[10vw] text-foreground/[0.04] whitespace-nowrap leading-none tracking-tight">
            HENDRIX-KENNEDY
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn delay={0.1} className="order-2 lg:order-1">
              <p className="text-primary font-semibold tracking-wider uppercase text-sm mb-4">Meet the Founder</p>
              <h2 className="text-3xl md:text-4xl font-serif mb-6">Angela Hendrix</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-5">
                Angela Hendrix is the Founder and Executive Director of the Hendrix-Kennedy Foundation, a 501(c)(3) nonprofit organization dedicated to helping individuals and families move from crisis into lasting stability.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-5">
                Driven by a deep calling to serve, Angela built the foundation on the belief that every person — regardless of their circumstances — deserves access to practical resources, compassionate support, and real opportunities for growth. Her vision was shaped by firsthand understanding of the challenges facing underserved communities, and a conviction that dignity and transformation go hand in hand.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Under her leadership, the foundation has grown to serve families across Texas and Arkansas, offering programs in community support, education, women and family empowerment, and youth enrichment. Angela leads with both heart and purpose — meeting people where they are while walking alongside them toward something better.
              </p>
              <div className="flex items-center gap-4 pt-6 border-t border-border/50">
                <div className="w-12 h-12 rounded-full overflow-hidden shadow-md shrink-0">
                  <img src={founderCasual} alt="Angela Hendrix" className="w-full h-full object-cover object-top" />
                </div>
                <div>
                  <p className="font-serif font-semibold text-foreground">Angela Hendrix</p>
                  <p className="text-sm text-muted-foreground">Founder & Executive Director, Hendrix-Kennedy Foundation</p>
                </div>
              </div>
              <div className="mt-8">
                <Link href="/about/angela">
                  <Button className="rounded-full font-semibold px-8 hover:scale-105 transition-transform duration-200">
                    Read Angela's Full Bio <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </FadeIn>

            <FadeIn className="order-1 lg:order-2">
              <div className="relative">
                <div className="rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[3/4]">
                  <img
                    src={founderStanding}
                    alt="Angela Hendrix, Founder of the Hendrix-Kennedy Foundation"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-primary font-semibold tracking-wider uppercase text-sm mb-4">Our Work in Action</p>
            <h2 className="text-3xl md:text-4xl font-serif">Serving our community, every day.</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[communityPhoto1, communityPhoto2, communityPhoto3].map((src, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="rounded-[2rem] overflow-hidden shadow-lg aspect-[4/3] hover:shadow-xl transition-shadow duration-300">
                  <img
                    src={src}
                    alt={["Angela Hendrix with a community member at an outreach event", "Angela Hendrix with a child at a community outreach event", "Volunteers and community members at a Hendrix-Kennedy Foundation outreach event"][i]}
                    className="w-full h-full object-cover"
                  />
                </div>
              </FadeIn>
            ))}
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
