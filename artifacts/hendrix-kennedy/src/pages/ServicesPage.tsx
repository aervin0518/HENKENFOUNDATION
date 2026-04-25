import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HeartHandshake, HandHeart, GraduationCap, Users, Shirt, Utensils, ArrowRight } from "lucide-react";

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
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: "Education & Life Skills",
    items: ["Financial literacy", "Job readiness & resume help", "Interview preparation", "Personal development workshops"],
    color: "bg-blue-50 text-blue-700",
  },
  {
    icon: <HeartHandshake className="w-8 h-8" />,
    title: "Women & Family Empowerment",
    items: ["Confidence rebuilding", "Trauma recovery support referrals", "Leadership development", "Mentorship opportunities"],
    color: "bg-rose-50 text-rose-700",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Youth & Community Enrichment",
    items: ["Character development", "Leadership training", "Community service initiatives"],
    color: "bg-amber-50 text-amber-700",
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

      <section className="py-20 bg-stone-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-3 mb-6">
              <Shirt className="w-6 h-6 text-primary" />
              <Utensils className="w-6 h-6 text-primary" />
            </div>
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
