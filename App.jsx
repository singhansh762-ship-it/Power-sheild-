import React, { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { CheckCircle2, Zap, Shield, Cpu, Gauge, Wrench, Phone, Mail, MapPin, Star, Sparkles, Fan, Battery } from "lucide-react";
import { motion } from "framer-motion";

// --- Helper components ---
const Section = ({ id, kicker, title, subtitle, children }: any) => (
  <section id={id} className="py-16 md:py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {(kicker || title || subtitle) && (
        <div className="mb-10 md:mb-14 text-center">
          {kicker && <p className="uppercase tracking-widest text-xs md:text-sm text-muted-foreground">{kicker}</p>}
          {title && (
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mt-2">
              {title}
            </h2>
          )}
          {subtitle && <p className="text-base md:text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  </section>
);

const Stat = ({ value, label }: any) => (
  <div className="text-center">
    <div className="text-3xl md:text-5xl font-extrabold">{value}</div>
    <div className="text-xs md:text-sm text-muted-foreground mt-1">{label}</div>
  </div>
);

// --- Main page ---
export default function PowerShieldSite() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const products = useMemo(() => ([
    {
      kva: "3 kVA",
      range: "90V – 300V / 130V – 300V",
      ideal: "1.5 Ton AC • Fridge • Home",
      model: "PS-3K",
      features: ["Digital Display", "High-Low Cutoff", "Copper Winding"],
    },
    {
      kva: "5 kVA",
      range: "90V – 300V / 130V – 300V",
      ideal: "2 Ton AC • Home + Office",
      model: "PS-5K",
      features: ["Surge Protection", "Thermal Overload", "Warranty 2 Years"],
    },
    {
      kva: "10 kVA",
      range: "90V – 300V / 130V – 300V",
      ideal: "Whole Home • Small Shop",
      model: "PS-10K",
      features: ["Microcontroller Control", "Delay Start", "Bypass Mode"],
    },
  ]), []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-slate-900 text-white grid place-items-center shadow">
              <Shield className="h-5 w-5" />
            </div>
            <span className="font-extrabold text-lg tracking-tight">Power Shield</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#products" className="hover:underline">Products</a>
            <a href="#features" className="hover:underline">Features</a>
            <a href="#specs" className="hover:underline">Specs</a>
            <a href="#faq" className="hover:underline">FAQ</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="rounded-2xl">
              <a href="https://wa.me/919000000000?text=Hi%20Power%20Shield%2C%20I%20want%20pricing" target="_blank" rel="noreferrer">WhatsApp</a>
            </Button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <Section
        id="home"
        kicker="Bharat ka dependable stabilizer"
        title={<>
          Protect Your Power. <span className="text-slate-500">Save Your Appliances.</span>
        </>}
        subtitle="Shahjahanpur-based manufacturer of domestic mainline stabilizers (3kVA • 5kVA • 10kVA). Reliable voltage control for homes, shops, and offices."
      >
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="space-y-6">
              <ul className="space-y-3">
                {[
                  { icon: <CheckCircle2 className="h-5 w-5" />, text: "Wide input range 90-300V & 130-300V options" },
                  { icon: <Zap className="h-5 w-5" />, text: "High/Low voltage cutoff & surge protection" },
                  { icon: <Cpu className="h-5 w-5" />, text: "Microcontroller-based precision regulation" },
                  { icon: <Wrench className="h-5 w-5" />, text: "Serviceable design • 2-year warranty" },
                ].map((f, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-0.5 text-slate-700">{f.icon}</div>
                    <p className="text-base md:text-lg">{f.text}</p>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="rounded-2xl" asChild>
                  <a href="#contact">Get Pricing</a>
                </Button>
                <Button size="lg" variant="outline" className="rounded-2xl" asChild>
                  <a href="#products">Explore Models</a>
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-4">
                <Stat value="10,000+" label="Units Protected" />
                <Stat value="2 Years" label="Warranty" />
                <Stat value=">99%" label="Voltage Accuracy" />
              </div>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <img
              src="https://images.unsplash.com/photo-1605146769289-440113cc3d00?q=80&w=1620&auto=format&fit=crop"
              alt="Power electronics with copper coils"
              className="rounded-2xl shadow-xl border"
            />
            <Badge className="absolute top-4 right-4 rounded-2xl px-3 py-1 text-xs">Made in India</Badge>
          </motion.div>
        </div>
      </Section>

      {/* PRODUCTS */}
      <Section id="products" kicker="Models" title="Choose Your Power Shield" subtitle="Domestic mainline stabilizers built for Indian voltage conditions.">
        <div className="grid md:grid-cols-3 gap-6">
          {products.map((p, idx) => (
            <Card key={idx} className="rounded-2xl shadow-sm hover:shadow-md transition">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold">{p.kva}</span>
                  <Badge className="rounded-xl">{p.model}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-sm text-muted-foreground">Input Range: {p.range}</div>
                <div className="flex items-center gap-2 text-sm"><Gauge className="h-4 w-4" /> Ideal: {p.ideal}</div>
                <ul className="space-y-2">
                  {p.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4" /> {f}
                    </li>
                  ))}
                </ul>
                <div className="pt-2 flex gap-2">
                  <Button asChild className="rounded-xl w-full"><a href="#contact">Request Quote</a></Button>
                  <Button asChild variant="outline" className="rounded-xl w-full"><a href="#specs">Full Specs</a></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* FEATURES */}
      <Section id="features" kicker="Why Power Shield" title="Engineered for tough grids" subtitle="Built by Deep Electrical Store • Shahjahanpur">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: <Shield className="h-6 w-6" />, title: "Appliance Safety", text: "Over/under-voltage cutoff, surge & short-circuit safeguards." },
            { icon: <Sparkles className="h-6 w-6" />, title: "Clean Output", text: "Low noise toroidal/laminated transformer & copper windings." },
            { icon: <Wrench className="h-6 w-6" />, title: "Service Friendly", text: "Modular boards, labeled wiring & local parts availability." },
            { icon: <Zap className="h-6 w-6" />, title: "High Efficiency", text: ">= 98% efficiency with minimal heat & intelligent delay start." },
          ].map((f, i) => (
            <Card key={i} className="rounded-2xl">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg"><span>{f.icon}</span> {f.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{f.text}</CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* SPECS */}
      <Section id="specs" kicker="Specifications" title="Technical Details">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="py-3 pr-4">Parameter</th>
                <th className="py-3 pr-4">3 kVA</th>
                <th className="py-3 pr-4">5 kVA</th>
                <th className="py-3 pr-4">10 kVA</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Input Range", "90-300V / 130-300V", "90-300V / 130-300V", "90-300V / 130-300V"],
                ["Output Voltage", "200-240V ± 1.5%", "200-240V ± 1.5%", "200-240V ± 1.5%"],
                ["Technology", "Auto Tap / Servo", "Auto Tap / Servo", "Servo"],
                ["Protection", "H/L Cutoff, Surge, Overload", "H/L Cutoff, Surge, Overload", "H/L Cutoff, Surge, Overload"],
                ["Display", "Digital 7-seg", "Digital 7-seg", "LCD"],
                ["Delay", "5–15 sec selectable", "5–15 sec selectable", "5–15 sec selectable"],
                ["Winding", "Copper", "Copper", "Copper"],
                ["Warranty", "24 months", "24 months", "24 months"],
              ].map((row, i) => (
                <tr key={i} className="border-b last:border-none">
                  <td className="py-3 pr-4 font-medium">{row[0]}</td>
                  <td className="py-3 pr-4">{row[1]}</td>
                  <td className="py-3 pr-4">{row[2]}</td>
                  <td className="py-3 pr-4">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section id="testimonials" kicker="Farq jo mehsoos ho" title="What customers say">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Rohit, Contractor", text: "Low voltage area me bilkul sahi kaam karta hai. AC safe!", stars: 5 },
            { name: "Shalini, Homeowner", text: "Installation easy, display helpful. Build quality solid.", stars: 5 },
            { name: "Imran, Shop Owner", text: "10kVA model ne poore dukaan ko stable rakha.", stars: 4 },
          ].map((t, i) => (
            <Card key={i} className="rounded-2xl">
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: t.stars }).map((_, s) => <Star key={s} className="h-4 w-4" />)}
                </div>
                <p className="text-sm mb-4">“{t.text}”</p>
                <p className="text-xs text-muted-foreground">— {t.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" kicker="FAQs" title="Sawalon ke jawab">
        <Accordion type="single" collapsible className="max-w-3xl mx-auto">
          <AccordionItem value="q1">
            <AccordionTrigger>90-300V aur 130-300V me kya farq hai?</AccordionTrigger>
            <AccordionContent>
              90-300V model zyada low voltage me bhi kaam karta hai (rural/edge feeders). 130-300V model cities me best value deta hai kyunki cost bhi kam hoti hai.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="q2">
            <AccordionTrigger>Servo vs Auto Tap?</AccordionTrigger>
            <AccordionContent>
              Servo models me motorized variac se smooth regulation hoti hai, high precision ke liye. Auto Tap relays se steps me regulate karta hai, zyada cost-effective.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="q3">
            <AccordionTrigger>Warranty claim kaise karein?</AccordionTrigger>
            <AccordionContent>
              Invoice ke saath WhatsApp par issue share karein. Hum pickup/repair/replace policy follow karte hain (T&C apply).
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Section>

      {/* CONTACT */}
      <Section id="contact" kicker="Let's talk" title="Request a Quote / Dealer Pricing" subtitle="Fill the form and we will get back to you within business hours.">
        <div className="grid md:grid-cols-5 gap-6">
          <Card className="md:col-span-3 rounded-2xl">
            <CardContent className="pt-6">
              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle2 className="mx-auto h-10 w-10" />
                  <p className="mt-3 font-medium">Thank you! We will contact you shortly.</p>
                </div>
              ) : (
                <form
                  className="grid gap-4"
                  onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                >
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm">Full Name</label>
                      <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your Name" className="rounded-xl" />
                    </div>
                    <div>
                      <label className="text-sm">Phone / WhatsApp</label>
                      <Input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91-" className="rounded-xl" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm">Message</label>
                    <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="I need a 5kVA stabilizer for my home…" className="rounded-xl min-h-[120px]" />
                  </div>
                  <div className="flex items-center gap-3">
                    <Button type="submit" className="rounded-2xl">Submit</Button>
                    <Button type="button" variant="outline" className="rounded-2xl" asChild>
                      <a href="mailto:deepelectrical27@gmail.com?subject=Power%20Shield%20Enquiry">Email Us</a>
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>

          <div className="md:col-span-2 space-y-4">
            <Card className="rounded-2xl">
              <CardContent className="pt-6 space-y-3 text-sm">
                <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 90000 00000</div>
                <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> deepelectrical27@gmail.com</div>
                <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Deep Electrical Store, Shahjahanpur, UP</div>
                <div className="flex items-center gap-2"><Fan className="h-4 w-4" /> GM Ceiling Fans Distributor</div>
                <div className="flex items-center gap-2"><Battery className="h-4 w-4" /> Power Shield • Stabilizers</div>
                <div className="pt-2">
                  <Button asChild className="rounded-2xl w-full">
                    <a
                      href="https://wa.me/919000000000?text=Hi%20Power%20Shield%2C%20I%20want%20dealer%20pricing"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Chat on WhatsApp
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>Business Hours</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Mon–Sat: 10:00 – 19:00 • Sunday: Closed
              </CardContent>
            </Card>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="border-t py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Power Shield by Deep Electrical Store • Shahjahanpur</p>
          <div className="flex items-center gap-3 text-xs">
            <a href="#privacy" className="hover:underline">Privacy</a>
            <span>•</span>
            <a href="#terms" className="hover:underline">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
