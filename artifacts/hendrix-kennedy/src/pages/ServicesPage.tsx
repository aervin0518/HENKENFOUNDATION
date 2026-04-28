import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HeartHandshake, HandHeart, GraduationCap, Users, ArrowRight } from "lucide-react";
import angelaEvent from "@assets/FB_IMG_1725498350753_1777143370938.jpg";
import css1 from "@assets/IMG_20260427_161809_1777387031991.jpg";
import css2 from "@assets/IMG_20260427_161814_1777387031992.jpg";
import css3 from "@assets/IMG_20260427_161819_1777387031993.jpg";
import css4 from "@assets/IMG_20260427_161837_1777387031994.jpg";
import css5 from "@assets/IMG_20260427_161843_1777387031995.jpg";
import css6 from "@assets/IMG_20260427_161852_1777387031996.jpg";
import css7 from "@assets/IMG_20260427_161858_1777387031996.jpg";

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

const serviceAreas = [
  {
    icon: <HandHeart className="w-8 h-8" />,
    title: "Community Support Services",
    items: ["Food assistance", "Clothing assistance", "Emergency resource referrals", "Holiday outreach programs"],
    color: "bg-amber-50 text-amber-800",
  },
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: "Education & Life Skills",
    items: ["Financial literacy", "Job readiness & resume help", "Interview preparation", "Personal development workshops"],
    color: "bg-stone-100 text-stone-700",
  },
  {
    icon: <HeartHandshake className="w-8 h-8" />,
    title: "Women & Family Empowerment",
    items: ["Confidence rebuilding", "Trauma recovery support referrals", "Leadership development", "Mentorship opportunities"],
    color: "bg-amber-100 text-amber-900",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Youth & Community Enrichment",
    items: ["Character development", "Leadership training", "Community service initiatives"],
    color: "bg-stone-800 text-amber-400",
  },
];


export default function ServicesPage() {
  return (
    <>
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="max-w-3xl mb-16">
            <p className="text-primary font-semibold tracking-wider uppercase text-sm mb-4">Areas of Service</p>
            <h1 className="text-5xl md:text-6xl font-serif mb-6">Practical help. Life skills. Community transformation.</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We offer a comprehensive range of programs designed to meet people where they are — from immediate needs to long-term growth.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8">
            {serviceAreas.map((area, i) => (
              <FadeIn key={area.title} delay={i * 0.1}>
                <Card className="h-full border-none shadow-lg rounded-[2rem] overflow-hidden group hover:shadow-xl transition-all duration-500 bg-white">
                  <CardHeader className="pb-4">
                    <div className={`w-16 h-16 rounded-2xl ${area.color} grid place-items-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                      {area.icon}
                    </div>
                    <CardTitle className="font-serif text-2xl">{area.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-4">
                      {area.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-muted-foreground">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Community Support Services — photo showcase */}
      <section className="bg-stone-950 py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="mb-12">
            <p className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Community Support Services</p>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-50 max-w-2xl leading-tight">
              Showing up for our community — every time.
            </h2>
          </FadeIn>

          {/* Editorial grid: large feature + 2 stacked */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
            <motion.div
              className="md:col-span-2 rounded-[2rem] overflow-hidden aspect-[4/3] md:aspect-auto md:row-span-2"
              style={{ minHeight: "420px" }}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <img src={css1} alt="Community outreach event" className="w-full h-full object-cover" />
            </motion.div>

            <motion.div
              className="rounded-[2rem] overflow-hidden aspect-[4/3]"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            >
              <img src={css2} alt="Community support in action" className="w-full h-full object-cover" />
            </motion.div>

            <motion.div
              className="rounded-[2rem] overflow-hidden aspect-[4/3]"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            >
              <img src={css3} alt="Volunteers serving the community" className="w-full h-full object-cover" />
            </motion.div>
          </div>

          {/* Brand divider */}
          <div className="flex items-center gap-4 my-3">
            <div className="h-px flex-1 bg-stone-800" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary shrink-0">Hendrix-Kennedy Foundation</span>
            <div className="h-px flex-1 bg-stone-800" />
          </div>

          {/* Bottom strip of 4 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
            {[css4, css5, css6, css7].map((src, i) => (
              <motion.div
                key={i}
                className="rounded-[1.5rem] overflow-hidden aspect-square"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              >
                <img src={src} alt={`Community support moment ${i + 4}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>

          {/* Pull quote */}
          <FadeIn delay={0.2}>
            <div className="border-l-4 border-primary pl-8 max-w-2xl">
              <p className="font-serif text-2xl italic text-stone-200 leading-relaxed mb-4">
                "We believe that practical help and heartfelt compassion can change the trajectory of a family — one interaction at a time."
              </p>
              <p className="text-sm text-stone-500 uppercase tracking-widest font-medium">— Angela Hendrix, Founder</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-accent/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <p className="text-primary font-semibold tracking-wider uppercase text-sm mb-4">Hear from Angela</p>
              <h2 className="text-3xl md:text-4xl font-serif mb-6">The heart behind the work.</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Angela Hendrix founded the Hendrix-Kennedy Foundation with a vision born from real experience and a deep calling to serve. In her own words, hear what drives the work — and why it matters so much to the people we serve.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Every program, every resource, and every interaction is guided by the same principle: meet people where they are, and walk with them toward something better.
              </p>
              <Link href="/about">
                <Button className="rounded-full font-semibold px-8 hover:scale-105 transition-transform duration-200">
                  Learn More About Angela <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="rounded-[2rem] overflow-hidden shadow-2xl aspect-[3/4] max-w-sm mx-auto">
                <img
                  src={angelaEvent}
                  alt="Angela Hendrix at a community event"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-20 bg-stone-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-serif mb-6">Need assistance?</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto">
              Reach out to us directly to learn how we can support you or your family. All inquiries are handled with care and confidentiality.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/contact">
                <Button size="lg" className="rounded-full font-semibold px-10 h-14 hover:scale-105 transition-transform duration-200">
                  Contact Us <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/donate">
                <Button size="lg" variant="outline" className="rounded-full font-semibold px-10 h-14 hover:scale-105 transition-transform duration-200">
                  Support Our Work
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
