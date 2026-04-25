import React, { useRef, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HeartHandshake, HandHeart, GraduationCap, Users, ArrowRight, Play, Pause } from "lucide-react";
import speakingVideo from "@assets/video-1777134199-1_1777134641245.mp4";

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

function VideoPlayer({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    if (!ref.current) return;
    if (playing) {
      ref.current.pause();
      setPlaying(false);
    } else {
      ref.current.play();
      setPlaying(true);
    }
  };

  return (
    <div
      className="relative rounded-[2rem] overflow-hidden shadow-2xl bg-stone-900 aspect-[9/16] max-w-sm mx-auto cursor-pointer group"
      onClick={toggle}
    >
      <video
        ref={ref}
        src={src}
        className="w-full h-full object-cover"
        playsInline
        onEnded={() => setPlaying(false)}
      />
      <div
        className={`absolute inset-0 bg-stone-950/50 flex items-center justify-center transition-opacity duration-300 ${
          playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"
        }`}
      >
        <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/40 flex items-center justify-center hover:bg-white/30 transition-colors duration-200">
          {playing
            ? <Pause className="w-8 h-8 text-white" />
            : <Play className="w-8 h-8 text-white ml-1" />
          }
        </div>
      </div>
    </div>
  );
}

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
              <VideoPlayer src={speakingVideo} />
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
