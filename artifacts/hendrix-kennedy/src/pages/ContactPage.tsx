import React, { useState } from "react";
import logoWht from "@assets/henken_logo_png_wht_1777387630321.png";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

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

export default function ContactPage() {
  const [email, setEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  return (
    <section className="relative py-24 bg-stone-100 min-h-[80vh] overflow-hidden">
      {/* Gold logo watermark — background decoration */}
      <img
        src={logoWht}
        alt=""
        aria-hidden="true"
        className="absolute top-1/2 -translate-y-1/2 -right-20 w-[480px] md:w-[560px] pointer-events-none select-none"
        style={{
          opacity: 0.07,
          filter: "brightness(0) sepia(1) saturate(400%) hue-rotate(5deg) brightness(0.6)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 relative z-10">
        <FadeIn>
          <h1 className="text-5xl md:text-6xl font-serif mb-6">Get in touch</h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Reach out for support, volunteer opportunities, donations, community partnerships, or program information.
          </p>

          <div className="space-y-6 text-foreground mb-12">
            {[
              { icon: <Mail className="w-5 h-5" />, text: "info@hendrixkennedyfoundation.org" },
              { icon: <Phone className="w-5 h-5" />, text: "+1 (832) 229-4255" },
              { icon: <MapPin className="w-5 h-5" />, text: "9490 Farm to Market 1960 Bypass Rd W\nSte 200/300, Humble, TX 77338" },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200 shrink-0 mt-0.5">
                  {icon}
                </div>
                <span className="font-medium whitespace-pre-line">{text}</span>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-[2rem] p-8 shadow-sm">
            <h3 className="font-serif text-xl mb-4">Stay Updated</h3>
            {newsletterSuccess ? (
              <p className="text-primary font-medium">Thank you for signing up! We'll be in touch.</p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setEmail("");
                  setNewsletterSuccess(true);
                }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <Input
                  type="email"
                  required
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-full h-12 px-6 bg-stone-50 border-stone-200"
                  data-testid="input-newsletter-email"
                />
                <Button className="rounded-full h-12 px-6 shadow-sm whitespace-nowrap hover:scale-105 transition-transform duration-200" data-testid="button-newsletter-submit">
                  Sign Up <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>
            )}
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
                <Button className="w-full rounded-xl h-14 text-base font-semibold shadow-md hover:scale-[1.01] transition-transform duration-200" data-testid="button-contact-submit">
                  Submit Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
}
