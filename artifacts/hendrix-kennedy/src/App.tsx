import React, { useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  HeartHandshake, HandHeart, GraduationCap, Users, 
  ArrowRight, Mail, Phone, MapPin, 
  ShieldCheck, Leaf, Quote
} from "lucide-react";
import founderPortrait from "@assets/IMG_9175_1777134807246.JPG";
import founderCasual from "@assets/IMG_9173_1777134807245.JPG";

const queryClient = new QueryClient();

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

function Home() {
  const [email, setEmail] = useState("");

  const serviceAreas = [
    {
      icon: <HandHeart className="w-8 h-8" />,
      title: "Community Support Services",
      items: ["Food assistance", "Clothing assistance", "Emergency resource referrals", "Holiday outreach programs"],
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Education & Life Skills",
      items: ["Financial literacy", "Job readiness & resume help", "Interview preparation", "Personal development workshops"],
    },
    {
      icon: <HeartHandshake className="w-8 h-8" />,
      title: "Women & Family Empowerment",
      items: ["Confidence rebuilding", "Trauma recovery support referrals", "Leadership development", "Mentorship opportunities"],
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Youth & Community Enrichment",
      items: ["Character development", "Leadership training", "Community service initiatives"],
    },
  ];

  const values = ["Compassion", "Empowerment", "Integrity", "Community", "Transformation", "Hope"];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button onClick={() => scrollTo("home")} className="flex items-center gap-3 group text-left" data-testid="link-home">
            <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground grid place-items-center font-serif text-xl font-bold shadow-sm group-hover:scale-105 transition-transform">
              HK
            </div>
            <div className="leading-tight hidden sm:block">
              <p className="font-serif font-bold text-lg text-foreground">Hendrix-Kennedy Foundation</p>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Helping People Heal, Build, and Rise</p>
            </div>
          </button>
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
            {["Mission", "Services", "Donate", "About", "Contact"].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollTo(item.toLowerCase())} 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid={`link-${item.toLowerCase()}`}
              >
                {item}
              </button>
            ))}
          </nav>
          <Button className="rounded-full shadow-sm font-semibold px-6" onClick={() => scrollTo("donate")} data-testid="button-nav-donate">
            Give / Partner
          </Button>
        </div>
      </header>

      <main id="home">
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-stone-900 text-stone-50">
          <div className="absolute inset-0 z-0">
            <img 
              src="/hero.png" 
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
                <Button size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 h-14" onClick={() => scrollTo("services")} data-testid="button-hero-support">
                  Get Support
                </Button>
                <Button size="lg" variant="outline" className="rounded-full border-stone-400 text-stone-100 hover:bg-stone-100 hover:text-stone-900 text-base px-8 h-14" onClick={() => scrollTo("donate")} data-testid="button-hero-donate">
                  Donate or Volunteer
                </Button>
              </div>
            </FadeIn>
          </div>
        </section>

        <section id="mission" className="py-24 bg-background">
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
              <FadeIn delay={0.1}>
                <Card className="h-full border-none shadow-md bg-accent/30 rounded-[2rem]">
                  <CardHeader>
                    <CardTitle className="font-serif text-2xl text-primary">Mission</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/80 leading-relaxed">
                      To strengthen individuals, families, and communities by providing essential resources, life-skills education, empowerment programs, and pathways to sustainable success.
                    </p>
                  </CardContent>
                </Card>
              </FadeIn>
              <FadeIn delay={0.2}>
                <Card className="h-full border-none shadow-md bg-accent/30 rounded-[2rem]">
                  <CardHeader>
                    <CardTitle className="font-serif text-2xl text-primary">Vision</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/80 leading-relaxed">
                      To build thriving communities where every person has access to the tools, resources, confidence, and support needed to live with dignity, purpose, and economic stability.
                    </p>
                  </CardContent>
                </Card>
              </FadeIn>
              <FadeIn delay={0.3}>
                <Card className="h-full border-none shadow-md bg-accent/30 rounded-[2rem]">
                  <CardHeader>
                    <CardTitle className="font-serif text-2xl text-primary">Purpose</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/80 leading-relaxed">
                      We serve as a bridge between crisis and stability by helping people move from survival mode into growth, healing, and self-sufficiency.
                    </p>
                  </CardContent>
                </Card>
              </FadeIn>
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
                  <FadeIn key={value} delay={i * 0.1} className="rounded-2xl bg-primary-foreground/10 px-6 py-8 text-center font-medium shadow-sm backdrop-blur-sm border border-primary-foreground/20">
                    {value}
                  </FadeIn>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        <section id="services" className="py-24 bg-stone-50">
          <div className="max-w-7xl mx-auto px-6">
            <FadeIn>
              <div className="max-w-3xl mb-16">
                <p className="text-primary font-semibold tracking-wider uppercase text-sm mb-4">Areas of Service</p>
                <h2 className="text-4xl md:text-5xl font-serif">Practical help. Life skills. Community transformation.</h2>
              </div>
            </FadeIn>
            
            <div className="grid md:grid-cols-2 gap-8">
              {serviceAreas.map((area, i) => (
                <FadeIn key={area.title} delay={i * 0.1}>
                  <Card className="h-full border-none shadow-lg rounded-[2rem] overflow-hidden group hover:shadow-xl transition-all duration-500 bg-white">
                    <CardHeader className="pb-4">
                      <div className="w-16 h-16 rounded-2xl bg-accent text-primary grid place-items-center mb-6 group-hover:scale-110 transition-transform duration-500">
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

        <section id="about" className="py-24 bg-background">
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
              <h2 className="text-4xl md:text-5xl font-serif mb-6">A bridge between crisis and stability.</h2>
              <div className="mb-6 pl-5 border-l-4 border-primary/40">
                <Quote className="w-5 h-5 text-primary/50 mb-2" />
                <p className="font-serif text-xl italic text-foreground/80 leading-relaxed">
                  "Meeting immediate needs while cultivating long-term transformation through service, support, and opportunity."
                </p>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                The Hendrix-Kennedy Foundation is committed to helping people heal from hardship, build practical skills, and rise into sustainable success. We believe that with the right support, every individual has the capacity to transform their circumstances.
              </p>
              <div className="grid grid-cols-3 gap-4 mb-8 pb-8 border-b border-border">
                <div>
                  <p className="font-serif text-2xl text-primary font-bold">501(c)(3)</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mt-1">Public Charity</p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-primary font-bold">4</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mt-1">Service Areas</p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-primary font-bold">6</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mt-1">Core Values</p>
                </div>
              </div>
              <Button size="lg" className="rounded-full font-semibold px-8" onClick={() => scrollTo("contact")} data-testid="button-about-contact">
                Contact Us
              </Button>
            </FadeIn>
          </div>
        </section>

        <section id="donate" className="py-24 bg-stone-900 text-stone-50">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <p className="text-primary-foreground/80 font-semibold tracking-wider uppercase text-sm mb-4">Support Our Work</p>
              <h2 className="text-4xl md:text-5xl font-serif mb-6">Give, volunteer, or partner with us.</h2>
              <p className="text-lg text-stone-400 leading-relaxed mb-10">
                Your gift helps people move from crisis to stability. Whether you are donating funds, volunteering your time, or partnering as an organization, your contribution makes a tangible difference in Humble, Texas and beyond.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 h-14" onClick={() => scrollTo("contact")} data-testid="button-donate-now">
                  Donate Now
                </Button>
                <Button size="lg" variant="outline" className="rounded-full border-stone-600 text-stone-200 hover:bg-stone-800 hover:text-white text-base px-8 h-14" onClick={() => scrollTo("contact")} data-testid="button-partner">
                  Become a Partner
                </Button>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <Card className="rounded-[2rem] bg-stone-800 border-stone-700 text-stone-100 shadow-xl">
                <CardHeader className="pb-4 border-b border-stone-700">
                  <CardTitle className="font-serif text-2xl flex items-center gap-3">
                    <ShieldCheck className="text-primary" />
                    Tax-Exempt Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex justify-between border-b border-stone-700 pb-4">
                    <span className="text-stone-400">Organization</span>
                    <span className="font-medium text-right">Hendrix-Kennedy Foundation</span>
                  </div>
                  <div className="flex justify-between border-b border-stone-700 pb-4">
                    <span className="text-stone-400">Employer ID</span>
                    <span className="font-medium font-mono">87-2695187</span>
                  </div>
                  <div className="flex justify-between border-b border-stone-700 pb-4">
                    <span className="text-stone-400">Status</span>
                    <span className="font-medium">501(c)(3) Public Charity</span>
                  </div>
                  <div className="flex justify-between border-b border-stone-700 pb-4">
                    <span className="text-stone-400">Effective Date</span>
                    <span className="font-medium">September 21, 2021</span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-stone-400">Contribution Deductibility</span>
                    <span className="font-medium text-primary-foreground">Yes</span>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          </div>
        </section>

        <section id="contact" className="py-24 bg-stone-100">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-serif mb-6">Get in touch</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-10">
                Reach out for support, volunteer opportunities, donations, community partnerships, or program information.
              </p>
              
              <div className="space-y-6 text-foreground mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="font-medium">info@hendrixkennedyfoundation.org</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-primary">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="font-medium">(555) 555-5555</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span className="font-medium">Humble, Texas • Arkansas Outreach</span>
                </div>
              </div>

              <div className="bg-white rounded-[2rem] p-8 shadow-sm">
                <h3 className="font-serif text-xl mb-4">Stay Updated</h3>
                <form onSubmit={(e) => { e.preventDefault(); setEmail(""); }} className="flex flex-col sm:flex-row gap-3">
                  <Input 
                    type="email" 
                    required 
                    placeholder="Email address" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    className="rounded-full h-12 px-6 bg-stone-50 border-stone-200" 
                    data-testid="input-newsletter-email"
                  />
                  <Button className="rounded-full h-12 px-6 shadow-sm whitespace-nowrap" data-testid="button-newsletter-submit">
                    Sign Up <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <Card className="rounded-[2rem] border-none shadow-xl bg-white overflow-hidden">
                <div className="bg-primary px-8 py-6 text-primary-foreground">
                  <CardTitle className="font-serif text-2xl">Send a Message</CardTitle>
                  <p className="text-primary-foreground/80 mt-2 text-sm">We'll get back to you as soon as possible.</p>
                </div>
                <CardContent className="p-8">
                  <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); }}>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Full Name</label>
                      <Input placeholder="Jane Doe" className="rounded-xl h-12 bg-stone-50 border-stone-200" data-testid="input-contact-name" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Email Address</label>
                      <Input type="email" placeholder="jane@example.com" className="rounded-xl h-12 bg-stone-50 border-stone-200" data-testid="input-contact-email" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Reason for Contacting</label>
                      <Input placeholder="Volunteer Inquiry" className="rounded-xl h-12 bg-stone-50 border-stone-200" data-testid="input-contact-reason" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Message</label>
                      <Textarea placeholder="How can we help?" className="rounded-xl min-h-[160px] resize-none bg-stone-50 border-stone-200 p-4" data-testid="textarea-contact-message" />
                    </div>
                    <Button className="w-full rounded-xl h-14 text-base font-semibold shadow-md" data-testid="button-contact-submit">
                      Submit Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </FadeIn>
          </div>
        </section>
      </main>

      <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="font-serif text-lg text-stone-100">Hendrix-Kennedy Foundation</p>
            <p className="text-sm mt-1 uppercase tracking-wider text-stone-500">Helping People Heal, Build, and Rise</p>
          </div>
          <p className="text-sm">© {new Date().getFullYear()} Hendrix-Kennedy Foundation. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/:rest*" component={() => <Home />} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
