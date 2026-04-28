import React from "react";
import heroImage from "@assets/FB_IMG_1731855813844_1777142747263.jpg";
import logoWht from "@assets/henken_logo_png_wht_1777387630321.png";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Leaf, HeartHandshake, HandHeart, GraduationCap, Users, ArrowRight } from "lucide-react";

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

const values = ["Compassion", "Empowerment", "Integrity", "Community", "Transformation", "Hope"];

const serviceAreas = [
  {
    icon: <HandHeart className="w-7 h-7" />,
    title: "Community Support",
    blurb: "Food assistance, clothing, emergency referrals, and holiday outreach.",
    href: "/services",
  },
  {
    icon: <GraduationCap className="w-7 h-7" />,
    title: "Education & Life Skills",
    blurb: "Financial literacy, job readiness, interview prep, and workshops.",
    href: "/services",
  },
  {
    icon: <HeartHandshake className="w-7 h-7" />,
    title: "Women & Family",
    blurb: "Confidence rebuilding, trauma recovery referrals, and mentorship.",
    href: "/services",
  },
  {
    icon: <Users className="w-7 h-7" />,
    title: "Youth Enrichment",
    blurb: "Character development, leadership training, and community service.",
    href: "/services",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-stone-900 text-stone-50">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Angela Hendrix speaking at a foundation anniversary event"
            className="w-full h-full object-cover opacity-50 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/80 to-transparent" />
        </div>

        {/* Gold logo watermark — top right */}
        <img
          src={logoWht}
          alt=""
          aria-hidden="true"
          className="absolute top-6 right-6 z-10 w-36 md:w-48 pointer-events-none select-none"
          style={{
            opacity: 0.22,
            filter: "sepia(1) saturate(400%) hue-rotate(5deg) brightness(1.1)",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 py-24 relative z-10 w-full">
          <FadeIn className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 px-4 py-2 text-sm mb-8 text-primary-foreground font-medium">
              <ShieldCheck className="w-4 h-4" /> 501(c)(3) Public Charity • Contributions are tax-deductible
            </div>
            <h1 className="text-5xl md:text-7xl font-serif leading-[1.1]">
              Helping People <span className="text-primary-foreground italic">Heal, Build,</span> and Rise.
            </h1>
            <p className="mt-8 text-xl text-stone-300 leading-relaxed max-w-2xl font-light">
              We serve as a bridge between crisis and stability by providing essential resources, life-skills education, empowerment programs, and pathways to sustainable success.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/services">
                <Button size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 h-14 hover:scale-105 transition-transform duration-200">
                  Get Support
                </Button>
              </Link>
              <Link href="/donate">
                <Button size="lg" variant="outline" className="rounded-full border-stone-400 text-stone-100 hover:bg-stone-100 hover:text-stone-900 text-base px-8 h-14 hover:scale-105 transition-transform duration-200">
                  Donate or Volunteer
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Scrolling marquee strip */}
      <div className="overflow-hidden bg-stone-950 border-y border-stone-800 py-3.5 select-none">
        <div className="marquee-track flex whitespace-nowrap w-max">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="flex items-center">
              <span className="mx-6 text-xs font-bold tracking-[0.25em] uppercase text-primary">Hendrix-Kennedy Foundation</span>
              <span className="text-stone-700 text-lg">◆</span>
            </span>
          ))}
        </div>
      </div>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <Leaf className="w-8 h-8 mx-auto text-primary mb-6" />
              <h2 className="text-4xl md:text-5xl font-serif">Rooted in our community.</h2>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                The Hendrix-Kennedy Foundation strengthens individuals, families, and communities by providing essential resources and pathways to sustainable success.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Mission", delay: 0.1, text: "To strengthen individuals, families, and communities by providing essential resources, life-skills education, empowerment programs, and pathways to sustainable success." },
              { title: "Vision", delay: 0.2, text: "To build thriving communities where every person has access to the tools, resources, confidence, and support needed to live with dignity, purpose, and economic stability." },
              { title: "Purpose", delay: 0.3, text: "We serve as a bridge between crisis and stability by helping people move from survival mode into growth, healing, and self-sufficiency." },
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

      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-serif">Core Values</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {values.map((value, i) => (
                <FadeIn key={value} delay={i * 0.08}>
                  <div className="rounded-2xl bg-primary-foreground/10 px-6 py-8 text-center font-medium shadow-sm backdrop-blur-sm border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-colors duration-200">
                    {value}
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="max-w-3xl mb-16">
              <p className="text-primary font-semibold tracking-wider uppercase text-sm mb-4">What We Do</p>
              <h2 className="text-4xl md:text-5xl font-serif">Practical help. Real transformation.</h2>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceAreas.map((area, i) => (
              <FadeIn key={area.title} delay={i * 0.1}>
                <Link href={area.href}>
                  <div className="group bg-white rounded-[2rem] p-8 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer h-full flex flex-col">
                    <div className="w-14 h-14 rounded-2xl bg-accent text-primary grid place-items-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      {area.icon}
                    </div>
                    <h3 className="font-serif text-xl mb-3">{area.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">{area.blurb}</p>
                    <div className="mt-6 flex items-center gap-2 text-primary text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      Learn more <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Ready to make a difference?</h2>
            <p className="text-lg text-primary-foreground/80 leading-relaxed mb-10 max-w-2xl mx-auto">
              Every contribution — whether your time, resources, or partnership — helps someone move from crisis to stability.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/donate">
                <Button size="lg" className="rounded-full bg-white text-primary hover:bg-stone-100 text-base px-10 h-14 font-semibold hover:scale-105 transition-transform duration-200">
                  Donate Now
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="rounded-full border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 text-base px-10 h-14 hover:scale-105 transition-transform duration-200">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
