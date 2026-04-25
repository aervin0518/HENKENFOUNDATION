import React, { useRef, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Leaf, HeartHandshake, HandHeart, GraduationCap, Users, ArrowRight, Play, Pause } from "lucide-react";
import photo1 from "@assets/IMG_9171_1777134807244.JPG";
import photo2 from "@assets/IMG_9172_1777134807244.JPG";
import photo3 from "@assets/IMG_9174_1777134807245.JPG";
import photo4 from "@assets/IMG_9176_1777134807246.JPG";
import photo5 from "@assets/IMG_9177_1777134807246.JPG";
import photo6 from "@assets/IMG_9178_1777134807247.JPG";
import photo7 from "@assets/IMG_9179_1777134807247.JPG";
import photo8 from "@assets/IMG_9180_1777134807248.JPG";
import photo9 from "@assets/IMG_9181_1777134807248.JPG";
import video1 from "@assets/video-1777134092-1_1777134641245.mp4";
import video2 from "@assets/video-1777134199-1_1777134641245.mp4";
import video3 from "@assets/video-1777134199-1_1777134807248.mp4";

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

const galleryPhotos = [
  { src: photo1, alt: "Hendrix-Kennedy Foundation community outreach" },
  { src: photo2, alt: "Angela Hendrix at a foundation event" },
  { src: photo3, alt: "Foundation program in action" },
  { src: photo4, alt: "Community support services" },
  { src: photo5, alt: "Women empowerment session" },
  { src: photo6, alt: "Youth enrichment program" },
  { src: photo7, alt: "Angela Hendrix, Founder" },
  { src: photo8, alt: "Life skills workshop" },
  { src: photo9, alt: "Foundation community gathering" },
];

function VideoCard({ src, label }: { src: string; label: string }) {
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
    <div className="relative rounded-[2rem] overflow-hidden shadow-xl bg-stone-900 aspect-[9/16] cursor-pointer group" onClick={toggle}>
      <video
        ref={ref}
        src={src}
        className="w-full h-full object-cover"
        loop
        playsInline
        onEnded={() => setPlaying(false)}
      />
      <div className={`absolute inset-0 bg-stone-950/40 flex items-center justify-center transition-opacity duration-300 ${playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"}`}>
        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
          {playing
            ? <Pause className="w-7 h-7 text-white" />
            : <Play className="w-7 h-7 text-white ml-1" />
          }
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 px-5 py-4 bg-gradient-to-t from-stone-950/80 to-transparent">
        <p className="text-white text-sm font-medium">{label}</p>
      </div>
    </div>
  );
}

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
            src={`${import.meta.env.BASE_URL}hero.png`}
            alt="Community members helping each other"
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/80 to-transparent" />
        </div>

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

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-primary font-semibold tracking-wider uppercase text-sm mb-4">Our Community</p>
            <h2 className="text-4xl md:text-5xl font-serif">Moments that matter.</h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Real people. Real impact. A glimpse into the work we do every day.
            </p>
          </FadeIn>
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {galleryPhotos.map((photo, i) => (
              <FadeIn key={i} delay={i * 0.06}>
                <div className="break-inside-avoid rounded-[1.5rem] overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-stone-950 text-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-primary font-semibold tracking-wider uppercase text-sm mb-4">See Us in Action</p>
            <h2 className="text-4xl md:text-5xl font-serif">Watch our work come to life.</h2>
            <p className="mt-6 text-lg text-stone-400 leading-relaxed">
              Click any video to play — see firsthand how the Hendrix-Kennedy Foundation is changing lives in our community.
            </p>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <FadeIn delay={0.1}>
              <VideoCard src={video1} label="Foundation Outreach" />
            </FadeIn>
            <FadeIn delay={0.2}>
              <VideoCard src={video2} label="Community Programs" />
            </FadeIn>
            <FadeIn delay={0.3}>
              <VideoCard src={video3} label="Women & Family Empowerment" />
            </FadeIn>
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
