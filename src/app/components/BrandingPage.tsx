import { useEffect, ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ExternalLink, Sparkles } from "lucide-react";
import { FadeUp, GlassBtn } from "./shared";

const PROTOTYPE_URL =
  "https://www.figma.com/design/228tT4sEVOQQOiSNe9l53t/SUGAR-AND-LACE?node-id=0-1&t=QaufbcFRK8kMoxg9-1";

const FACTS = [
  { label: "ROLE", value: "UI/UX Designer" },
  { label: "TYPE", value: "Desktop Website" },
  { label: "TOOLS", value: "Figma + AI Agents" },
  { label: "NOTE", value: "First solo project" },
];

const AUDIENCE = ["Young adults", "Couples", "Families", "Event planners", "Corporate clients"];

const PROCESS = [
  {
    step: "01",
    title: "Designed it myself",
    text: "Created the brand identity and most of the core screens on my own, including home, categories and contact.",
  },
  {
    step: "02",
    title: "Extended with Figma AI agents",
    text: "Experimented with Figma's AI agents to design the complete website, building on the identity and screens I had defined.",
    ai: true,
  },
];

const PALETTE = ["#FFF8F2", "#4A1D1F", "#FFFCFC", "#FFDADA", "#FCEA2B"];

const SCREENS = [
  {
    img: "/images/branding/home.png",
    label: "Home",
    text: "Introduces the brand with featured collections and clear hierarchy.",
  },
  {
    img: "/images/branding/categories.png",
    label: "Categories",
    text: "Organized categories make product discovery simple.",
  },
  {
    img: "/images/branding/contact form.png",
    label: "Contact Form",
    text: "A simple way to inquire about custom orders.",
  },
];

const CHALLENGES = [
  "Translating the needs of a small home bakery into a meaningful digital experience.",
  "Balancing aesthetic appeal with usability, keeping the interface clean and easy to navigate.",
  "Creating an elegant, handcrafted identity that stays consistent, yet simple enough for a small business to maintain.",
];

function Card({ title, badge, children, className = "" }: { title: string; badge?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`border border-white/20 rounded-[30px] p-8 md:p-12 bg-white/5 backdrop-blur-sm h-full ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <p className="text-2xl font-bold">{title}</p>
        {badge}
      </div>
      {children}
    </div>
  );
}

const AiBadge = () => (
  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#ff9d9d]/30 bg-[#ff9d9d]/10 text-[#ff9d9d] text-xs font-medium tracking-wider">
    <Sparkles className="w-4 h-4" />
    AI-ASSISTED
  </span>
);

// ════════════════════════════════════════════
//  Page: Branding detail
// ════════════════════════════════════════════
export default function BrandingPage({ onBack }: { onBack: () => void }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen font-poppins text-white" style={{ background: "linear-gradient(to bottom,#000,#001833)" }}>
      {/* Back nav */}
      <div className="fixed top-4 left-6 z-50">
        <GlassBtn onClick={onBack}>
          <span className="flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            Back
          </span>
        </GlassBtn>
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-28 pb-24">
        {/* ── Hero ── */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-16">
          <h1 className="font-poppins text-5xl md:text-7xl text-center mb-3">Sugar & Lace</h1>
          <p className="text-xl md:text-2xl text-center text-[#ff9d9d] mb-4 italic" style={{ fontFamily: "'Satisfy', cursive" }}>
            Baking Sweet Moments, One Slice at a Time.
          </p>
          <p className="text-center text-white/60 tracking-widest text-sm mb-10">HOME BAKERY BRANDING & WEBSITE</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {FACTS.map((f) => (
              <div key={f.label} className="border border-white/15 rounded-2xl px-5 py-4 bg-white/5 text-center">
                <p className="text-xs text-white/50 tracking-widest mb-1">{f.label}</p>
                <p className="text-base md:text-lg font-semibold">{f.value}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <GlassBtn onClick={() => window.open(PROTOTYPE_URL, "_blank")}>
              <span className="flex items-center gap-2">
                View Design in Figma
                <ExternalLink className="w-4 h-4" />
              </span>
            </GlassBtn>
          </div>
        </motion.div>

        {/* ── Problem + Context ── */}
        <FadeUp className="mb-10">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <Card title="Problem">
              <p className="text-lg leading-relaxed text-white/85">
                Small home bakeries rely on social media and often lack a dedicated digital presence that reflects their brand and makes it easy to explore products or get in touch.
              </p>
            </Card>
            <Card title="Context">
              <p className="text-lg leading-relaxed text-white/85">
                Sugar & Lace is a boutique home bakery making handcrafted cakes, cupcakes and pastries for celebrations.
              </p>
              <p className="text-base leading-relaxed text-white/60 mt-5">
                My first independent UI/UX project, with the constraint of keeping the design simple enough for a small business owner to maintain.
              </p>
            </Card>
          </div>
        </FadeUp>

        {/* ── Audience ── */}
        <FadeUp className="mb-10">
          <Card title="Target Audience">
            <div className="flex flex-wrap gap-3">
              {AUDIENCE.map((a) => (
                <span key={a} className="px-5 py-2.5 rounded-full border border-white/20 bg-white/5 text-base md:text-lg text-white/80">
                  {a}
                </span>
              ))}
            </div>
          </Card>
        </FadeUp>

        {/* ── Process ── */}
        <FadeUp className="mb-10">
          <Card title="My Process">
            <div className="grid md:grid-cols-2 gap-5">
              {PROCESS.map((p) => (
                <div key={p.step} className="border border-white/15 rounded-2xl p-6 bg-white/5">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs tracking-widest text-[#ff9d9d]">STEP {p.step}</p>
                    {p.ai && <AiBadge />}
                  </div>
                  <p className="text-xl font-semibold mb-3">{p.title}</p>
                  <p className="text-base md:text-lg leading-relaxed text-white/75">{p.text}</p>
                </div>
              ))}
            </div>
          </Card>
        </FadeUp>

        {/* ── Brand Identity ── */}
        <FadeUp className="mb-10">
          <Card title="Brand Identity">
            <p className="text-lg leading-relaxed text-white/80 mb-8">
              Soft handwritten type and a minimalist whisk illustration create an elegant, homemade feel. Warm cocoa and cream tones keep it cozy yet premium.
            </p>

            {/* Logo */}
            <div className="grid grid-cols-2 gap-6 mb-12">
              {["/images/branding/logo_dark.png", "/images/branding/logo_light.png"].map((src, i) => (
                <motion.div key={i} whileHover={{ scale: 1.03 }} className="rounded-2xl overflow-hidden">
                  <img src={src} alt={`Sugar & Lace logo variant ${i + 1}`} className="w-full object-contain p-6" />
                </motion.div>
              ))}
            </div>

            {/* Palette */}
            <p className="text-xl font-semibold mb-5">Color Palette</p>
            <div className="flex flex-wrap justify-between gap-6 mb-12">
              {PALETTE.map((hex) => (
                <div key={hex} className="flex flex-col items-center gap-2">
                  <div className="w-20 h-20 md:w-28 md:h-28 rounded-full border border-black/20 shadow-lg" style={{ background: hex }} />
                  <span className="text-xs md:text-sm font-mono text-white bg-white/10 px-3 py-1 rounded-full">{hex}</span>
                </div>
              ))}
            </div>

            {/* Typography */}
            <p className="text-xl font-semibold mb-5">Typography</p>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="border border-white/15 rounded-2xl p-6 bg-white/5">
                <p className="text-xs text-white/50 tracking-widest mb-2">HEADINGS</p>
                <p className="text-3xl" style={{ fontFamily: "'Satisfy', cursive" }}>Satisfy</p>
              </div>
              <div className="border border-white/15 rounded-2xl p-6 bg-white/5">
                <p className="text-xs text-white/50 tracking-widest mb-2">BODY</p>
                <p className="text-3xl font-poppins">Poppins</p>
              </div>
            </div>
          </Card>
        </FadeUp>

        {/* ── Key Screens ── */}
        <FadeUp className="mb-10">
          <div className="mb-8">
            <p className="text-2xl font-bold mb-2">Key Screens</p>
            <p className="text-lg text-white/70">From discovering the bakery to getting in touch.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {SCREENS.map((s) => (
              <motion.div key={s.label} whileHover={{ y: -5 }} className="rounded-2xl overflow-hidden border border-white/10 bg-white/5">
                <img src={s.img} alt={`Sugar & Lace ${s.label} screen`} className="w-full object-cover" />
                <div className="p-5">
                  <h3 className="font-semibold text-lg mb-2">{s.label}</h3>
                  <p className="text-base leading-relaxed text-white/70">{s.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </FadeUp>

        {/* ── Challenges + Outcome ── */}
        <FadeUp className="mb-12">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <Card title="Design Challenges">
              <ul className="list-disc pl-6 space-y-3 text-lg text-white/85">
                {CHALLENGES.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </Card>
            <Card title="Outcome">
              <p className="text-lg leading-relaxed text-white/85">
                A cohesive brand identity and a complete desktop website that reflect Sugar & Lace's handcrafted values, with an inviting first impression and an easy path to explore and get in touch.
              </p>
              <p className="text-lg leading-relaxed text-white/85 mt-5">
                It also gave me hands-on experience using AI agents in a design workflow.
              </p>
            </Card>
          </div>
        </FadeUp>

        {/* Back to Portfolio */}
        <div className="flex justify-center">
          <GlassBtn onClick={onBack}>
            <span className="flex items-center gap-2">
              <ArrowLeft className="w-5 h-5" />
              Back to Portfolio
            </span>
          </GlassBtn>
        </div>
      </div>
    </div>
  );
}
