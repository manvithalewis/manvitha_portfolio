import { useEffect, ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { FadeUp, GlassBtn } from "./shared";

const FIGMA_URL =
  "https://www.figma.com/design/tWtK5PzGIh1WYEpuhRAHHV/Laundry-management-system?node-id=0-1&t=pyAOYulAD3AWuKzo-1";

const LAUNDRY_SCREENS = [
  { img: "/images/laundry/hosteller.png", label: "Hosteller Module" },
  { img: "/images/laundry/outsider.png", label: "Outsider Module" },
  { img: "/images/laundry/admin.png", label: "Admin Module" },
  { img: "/images/laundry/superadmin.png", label: "Super Admin Module" },
];

const FACTS = [
  { label: "ROLE", value: "UI/UX Designer" },
  { label: "TYPE", value: "Web Application" },
  { label: "SCOPE", value: "High-fidelity UI" },
  { label: "MODULES", value: "4 user roles" },
];

const ROLES = [
  { title: "Hosteller", text: "Access to their own laundry activities and relevant information." },
  { title: "Outsider / Admin", text: "Manage outsider laundry activity with organized, accessible data." },
  { title: "Super Admin", text: "Broader control, with management and monitoring across the system." },
];

const CONTRIBUTIONS = [
  "Designed high-fidelity UI screens across the application",
  "Built consistent layouts, components and navigation patterns",
  "Designed responsive interfaces for different screen sizes",
  "Collaborated with developers and stakeholders, refining designs from feedback",
];

const CHALLENGES = [
  "Keeping one consistent experience across multiple user roles.",
  "Laying out operational data so users find what they need quickly.",
  "Fast access to frequent features without overwhelming the interface.",
];

const PALETTE = ["#FFFFFF", "#5447E3", "#000000"];

function Card({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`border border-white/20 rounded-[30px] p-8 md:p-12 bg-white/5 backdrop-blur-sm h-full ${className}`}>
      <p className="text-2xl font-bold mb-5">{title}</p>
      {children}
    </div>
  );
}

// ════════════════════════════════════════════
//  Page: Laundry Management System detail
// ════════════════════════════════════════════
export default function LaundryPage({ onBack }: { onBack: () => void }) {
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
          <h1 className="font-itim text-4xl md:text-6xl text-center mb-10 leading-tight">
            i-Laundroid: A Laundry Management System
          </h1>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {FACTS.map((f) => (
              <div key={f.label} className="border border-white/15 rounded-2xl px-5 py-4 bg-white/5 text-center">
                <p className="text-xs text-white/50 tracking-widest mb-1">{f.label}</p>
                <p className="text-base md:text-lg font-semibold">{f.value}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <GlassBtn onClick={() => window.open(FIGMA_URL, "_blank")}>
              <span className="flex items-center gap-2">
                View Design in Figma
                <ExternalLink className="w-4 h-4" />
              </span>
            </GlassBtn>
          </div>
        </motion.div>

        {/* ── Overview + Contribution ── */}
        <FadeUp className="mb-10">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <Card title="Overview">
              <p className="text-lg leading-relaxed text-white/85">
                A laundry management web app that organizes order management, customer management, billing, dashboards and reporting across different user roles.
              </p>
              <p className="text-lg leading-relaxed text-white/85 mt-5">
                I designed the complete UI with a focus on consistency, clear information hierarchy and efficient navigation.
              </p>
            </Card>

            <Card title="My Contribution">
              <ul className="list-disc pl-6 space-y-3 text-lg text-white/85">
                {CONTRIBUTIONS.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </Card>
          </div>
        </FadeUp>

        {/* ── User Roles ── */}
        <FadeUp className="mb-10">
          <Card title="User Roles">
            <p className="text-lg text-white/80 mb-8">
              Each role has its own workflow and permissions, and the interface adapts the information and actions to each one.
            </p>
            <div className="grid md:grid-cols-3 gap-5">
              {ROLES.map((r) => (
                <div key={r.title} className="border border-white/15 rounded-2xl p-6 bg-white/5">
                  <p className="text-xl font-semibold mb-3">{r.title}</p>
                  <p className="text-base leading-relaxed text-white/70">{r.text}</p>
                </div>
              ))}
            </div>
          </Card>
        </FadeUp>

        {/* ── Key Screens ── */}
        <FadeUp className="mb-10">
          <div className="mb-8">
            <p className="text-2xl font-bold mb-2">Key Screens</p>
            <p className="text-lg text-white/60">Dashboards, orders, customers, billing and reporting, shaped around each role.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {LAUNDRY_SCREENS.map((s) => (
              <motion.div key={s.label} whileHover={{ scale: 1.04, y: -4 }} transition={{ duration: 0.2 }} className="text-center">
                <img src={s.img} alt={s.label} className="w-full rounded-xl mb-3 shadow-lg" />
                <p className="text-base font-bold">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </FadeUp>

        {/* ── Visual System ── */}
        <FadeUp className="mb-10">
          <Card title="Visual System">
            <p className="text-lg leading-relaxed text-white/80 mb-8">
              A minimal, professional palette keeps the interface clean and puts emphasis on key actions. Poppins gives consistent readability across dashboards, tables and forms.
            </p>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-xl font-semibold mb-4">Color Palette</p>
                <div className="flex flex-wrap gap-6">
                  {PALETTE.map((hex) => (
                    <div key={hex} className="flex flex-col items-center gap-2">
                      <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border border-black/20 shadow-lg" style={{ background: hex }} />
                      <span className="text-xs font-mono text-white bg-white/10 px-2.5 py-1 rounded-full">{hex}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xl font-semibold mb-4">Typography</p>
                <div className="border border-white/15 rounded-2xl p-6 bg-white/5">
                  <p className="text-xs text-white/50 tracking-widest mb-2">FONT</p>
                  <p className="text-3xl font-poppins">Poppins</p>
                  <p className="text-xl mt-2 font-poppins text-white/70">i-Laundroid</p>
                </div>
              </div>
            </div>
          </Card>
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
                Delivered a complete high-fidelity UI for a multi-module laundry system, with a consistent experience across hostel, outsider, admin and super admin workflows.
              </p>
              <p className="text-lg leading-relaxed text-white/85 mt-5">
                It strengthened my experience designing complex web apps where different users share one system through different permissions.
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
