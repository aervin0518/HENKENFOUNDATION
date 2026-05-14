import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Medal, Heart, Sparkles, BookOpen, Users } from "lucide-react";
import founderPortrait from "@assets/IMG_9171.JPG";
import founderStanding from "@assets/Screenshot_20250628_122546_Photos.jpg";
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

const sections = [
  {
    icon: <Heart className="w-6 h-6" />,
    label: "The Hendrix-Kennedy Foundation",
    body: "Founded with a mission to uplift underprivileged communities, The Hendrix-Kennedy Foundation operates as a vital community development center. The foundation provides essential services such as food and clothing assistance to those in need, while also offering life skills classes to empower individuals to overcome economic and social challenges. By addressing immediate needs and fostering long-term self-sufficiency, the foundation plays a transformative role in the lives of countless individuals and families.",
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    label: "Let There Be (LTB) Event Décor and More",
    body: "LTB Event Décor and More is a celebrated business specializing in creating unforgettable event experiences. Known for its innovative and personalized designs, LTB caters to a wide range of events, from weddings to corporate gatherings, making it a sought-after name in the industry. Additionally, LTB has expanded its offerings to include wreath and soap making, blending creativity with craftsmanship to produce unique, high-quality products that resonate with clients' individual tastes.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    label: "Remnant Mentality Ministries",
    body: "As a Senior Leader of Remnant Mentality Ministries, Angela Hendrix is dedicated to fostering spiritual growth, leadership development, and healing. She is particularly passionate about advocating for women, helping them heal from the inside out from trauma and developmental issues. Her ministry work emphasizes empowerment, equipping, encouragement, educating and restoration, guiding individuals on a journey toward emotional and spiritual renewal.",
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    label: "Educational Background & Personal Life",
    body: "Angela Hendrix studied Psychology at Henderson State University, a foundation that supports her understanding of human behavior and informs her approach to community development and personal healing. She is the proud mother of two adult children and the grandmother of two cherished grandchildren. Since November 2017, she has called greater Houston, Texas home, where she continues to make a profound impact both locally and throughout the state of Arkansas.",
  },
];

export default function AngelaBioPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-stone-950 text-stone-50 pt-16 pb-0 overflow-hidden">
        {/* Ghost text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <p className="font-serif font-bold text-[12vw] text-white/[0.03] whitespace-nowrap leading-none tracking-tight">
            ANGELA HENDRIX
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <FadeIn>
            <Link href="/about">
              <span className="inline-flex items-center gap-2 text-sm text-stone-400 hover:text-primary transition-colors cursor-pointer mb-10 group">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
                Back to About
              </span>
            </Link>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <FadeIn className="pb-16">
              <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-1.5 mb-6">
                <Medal className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold tracking-widest uppercase text-primary">Founder & Executive Director</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-serif leading-[1.05] mb-6">Angela<br />Hendrix</h1>
              <p className="text-stone-400 text-lg leading-relaxed max-w-lg">
                Retired Army veteran. Community builder. Founder. Minister. Angela's 21 years of military service formed the bedrock of a lifelong mission to serve, lead, and transform communities.
              </p>
            </FadeIn>

            <FadeIn delay={0.15} className="flex justify-center lg:justify-end">
              <div className="w-72 md:w-80 rounded-t-[2.5rem] overflow-hidden shadow-2xl">
                <img
                  src={founderPortrait}
                  alt="Angela Hendrix, Founder of the Hendrix-Kennedy Foundation"
                  className="w-full h-full object-cover object-top"
                  style={{ aspectRatio: "4/5" }}
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Opening bio */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-6">
          <FadeIn>
            <div className="mb-8 pl-6 border-l-4 border-primary">
              <p className="font-serif text-2xl md:text-3xl italic text-foreground/80 leading-relaxed">
                "Drawing upon her extensive experience in the military, she has channeled her passion for helping others into a multifaceted career dedicated to service and community transformation."
              </p>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Angela Hendrix is a retired Army veteran who honorably served for 21 years, embodying a lifelong commitment to leadership, service, and community development. She is the founder and CEO of The Hendrix-Kennedy Foundation, the creator of Let There Be (LTB) Event Décor and More, and a Senior Leader of Remnant Mentality Ministries — three distinct callings united by a single conviction: people deserve the resources, dignity, and opportunity to thrive.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Roles & sections */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Photo column */}
            <FadeIn className="lg:col-span-1 lg:sticky lg:top-24">
              <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-[3/4]">
                <img
                  src={founderStanding}
                  alt="Angela Hendrix"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </FadeIn>

            {/* Content column */}
            <div className="lg:col-span-2 space-y-12">
              {sections.map((section, i) => (
                <FadeIn key={section.label} delay={i * 0.08}>
                  <div className="flex gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-1">
                      {section.icon}
                    </div>
                    <div>
                      <h2 className="font-serif text-xl md:text-2xl text-foreground mb-3">{section.label}</h2>
                      <p className="text-muted-foreground leading-relaxed text-lg">{section.body}</p>
                    </div>
                  </div>
                  {i < sections.length - 1 && <div className="mt-12 h-px bg-border ml-17" />}
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Community Impact closing */}
      <section className="py-20 bg-stone-950 text-stone-50 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden flex items-center justify-center">
          <p className="font-serif font-bold text-[10vw] text-white/[0.03] whitespace-nowrap leading-none">
            COMMUNITY IMPACT
          </p>
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <FadeIn>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px flex-1 bg-stone-800" />
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary shrink-0">Community Impact & Vision</span>
              <div className="h-px flex-1 bg-stone-800" />
            </div>
            <p className="text-xl md:text-2xl font-serif text-stone-200 leading-relaxed mb-8">
              Whether through providing basic needs, teaching life skills, or creating stunning event experiences, Angela is dedicated to building stronger communities. Her work bridges gaps and creates opportunities for growth and healing, reflecting a deep commitment to service, resilience, and transformation.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full overflow-hidden shadow-lg shrink-0">
                <img src={founderCasual} alt="Angela Hendrix" className="w-full h-full object-cover object-top" />
              </div>
              <div>
                <p className="font-serif font-semibold text-stone-100">Angela Hendrix</p>
                <p className="text-sm text-primary font-medium">Founder & Executive Director · Hendrix-Kennedy Foundation</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <h3 className="font-serif text-3xl mb-4">Inspired by Angela's story?</h3>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">Support the foundation she built — every contribution helps families heal, grow, and rise.</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/donate">
                <Button size="lg" className="rounded-full px-10 h-14 font-semibold hover:scale-105 transition-transform duration-200">
                  Support the Foundation
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="rounded-full px-10 h-14 font-semibold hover:scale-105 transition-transform duration-200">
                  Back to About
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
