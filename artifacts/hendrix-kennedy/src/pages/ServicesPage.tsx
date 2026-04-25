import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HeartHandshake, HandHeart, GraduationCap, Users, ArrowRight } from "lucide-react";
import angelaEvent from "@assets/FB_IMG_1725498350753_1777143370938.jpg";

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
