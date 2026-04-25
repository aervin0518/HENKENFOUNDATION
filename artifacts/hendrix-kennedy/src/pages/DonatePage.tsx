import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Heart, Users, Handshake } from "lucide-react";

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

const ways = [
  {
    icon: <Heart className="w-7 h-7" />,
    title: "Donate Funds",
    description: "Your financial gift directly funds food assistance, educational programs, clothing drives, and emergency resources for those in need.",
    cta: "Give Now",
    href: "/contact",
  },
  {
    icon: <Users className="w-7 h-7" />,
    title: "Volunteer",
    description: "Share your time and talents. Whether helping at events, leading workshops, or assisting with outreach — every hour makes a difference.",
    cta: "Volunteer",
    href: "/contact",
  },
  {
    icon: <Handshake className="w-7 h-7" />,
    title: "Partner With Us",
    description: "Businesses, faith communities, and organizations can partner with us through in-kind donations, sponsorships, or collaborative programs.",
    cta: "Become a Partner",
    href: "/contact",
  },
];

export default function DonatePage() {
  return (
    <>
      <section className="py-24 bg-stone-900 text-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="max-w-3xl mb-16">
            <p className="text-primary-foreground/80 font-semibold tracking-wider uppercase text-sm mb-4">Support Our Work</p>
            <h1 className="text-5xl md:text-6xl font-serif mb-6">Give, volunteer, or partner with us.</h1>
            <p className="text-lg text-stone-400 leading-relaxed">
              Your contribution helps people move from crisis to stability. Every gift — no matter the size — creates real change in Humble, Texas and beyond.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            {ways.map((way, i) => (
              <FadeIn key={way.title} delay={i * 0.1}>
                <div className="bg-stone-800 rounded-[2rem] p-8 border border-stone-700 hover:border-primary/50 hover:bg-stone-800/80 transition-all duration-300 group h-full flex flex-col">
                  <div className="w-14 h-14 rounded-2xl bg-primary/20 text-primary grid place-items-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {way.icon}
                  </div>
                  <h3 className="font-serif text-2xl text-stone-100 mb-4">{way.title}</h3>
                  <p className="text-stone-400 leading-relaxed flex-1 mb-8">{way.description}</p>
                  <Link href={way.href}>
                    <Button className="rounded-full w-full hover:scale-105 transition-transform duration-200">
                      {way.cta}
                    </Button>
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <p className="text-primary font-semibold tracking-wider uppercase text-sm mb-4">Tax Information</p>
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Your donation is fully tax-deductible.</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              The Hendrix-Kennedy Foundation is a registered 501(c)(3) public charity. All donations are tax-deductible to the full extent permitted by law. We are committed to responsible stewardship of every contribution we receive.
            </p>
            <Link href="/contact">
              <Button size="lg" className="rounded-full font-semibold px-8 hover:scale-105 transition-transform duration-200">
                Contact Us to Donate
              </Button>
            </Link>
          </FadeIn>
          <FadeIn delay={0.2}>
            <Card className="rounded-[2rem] bg-stone-900 border-stone-800 text-stone-100 shadow-xl">
              <CardHeader className="pb-4 border-b border-stone-800">
                <CardTitle className="font-serif text-2xl flex items-center gap-3">
                  <ShieldCheck className="text-primary" />
                  Tax-Exempt Details
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-0">
                {[
                  { label: "Organization", value: "Hendrix-Kennedy Foundation" },
                  { label: "Employer ID (EIN)", value: "87-2695187", mono: true },
                  { label: "Status", value: "501(c)(3) Public Charity" },
                  { label: "Effective Date", value: "September 21, 2021" },
                  { label: "Deductibility", value: "Yes — fully deductible", highlight: true },
                ].map(({ label, value, mono, highlight }) => (
                  <div key={label} className="flex justify-between items-center py-4 border-b border-stone-800 last:border-0">
                    <span className="text-stone-400 text-sm">{label}</span>
                    <span className={`font-medium text-right ${mono ? "font-mono text-sm" : ""} ${highlight ? "text-primary" : "text-stone-100"}`}>
                      {value}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
