import { useEffect, ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Sparkles } from "lucide-react";

function GlassBtn({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-all duration-300 shadow-lg"
    >
      {children}
    </button>
  );
}

function FadeUp({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Reusable section card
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

const KNOTLY_SCREENS = [
  {
    img: "/images/knotly/SPLASH_SCREEN.png",
    label: "Splash Screen",
    description: "A warm, handcrafted first impression.",
  },
  {
    img: "/images/knotly/knotly_home.png",
    label: "Home Screen",
    description: "Quick access to the ongoing project, wishlist and saved projects.",
  },
  {
    img: "/images/knotly/ONGOING_PROJECT.png",
    label: "Ongoing Project",
    description: "Progress, rounds, instructions and yarn details in one view.",
  },
  {
    img: "/images/knotly/MY_WISHLIST.png",
    label: "My Wishlist",
    description: "Saved patterns in a visual collection.",
  },
];

const COMPETITORS = [
  {
    name: "Ribblr",
    does: "Interactive patterns with row tracking, counters and built-in stitch tutorials.",
    gap: "These tools only work for patterns published on Ribblr, not tutorials found elsewhere.",
  },
  {
    name: "Ravelry",
    does: "The largest pattern database, with library, queue and stash.",
    gap: "No official mobile app, so phone use relies on third-party clients.",
  },
  {
    name: "Hooked",
    does: "Plain-English row explanations and smart stitch tracking.",
    gap: "Patterns must be imported, and unlimited explanations are paid.",
  },
  {
    name: "Pocket Crochet",
    does: "Multiple row counters and tracking for projects, patterns and yarn.",
    gap: "Tracking-first, so inspiration and projects feel like separate worlds.",
  },
];

const JOURNEY = [
  { step: "Discover", text: "Find a pattern that interests them." },
  { step: "Save", text: "Save patterns and inspiration." },
  { step: "Create", text: "Start a project and track progress." },
  { step: "Continue", text: "Pick up where they stopped." },
];

const CORE_FEATURES = [
  {
    problem: "Patterns and inspiration are scattered across platforms.",
    feature: "One saved library",
    solution: "Save patterns from anywhere into a single visual Wishlist, surfaced right on the Home Screen so they are easy to find again.",
    screens: "Home · My Wishlist",
  },
  {
    problem: "Unfinished projects are hard to follow and pick back up.",
    feature: "Ongoing project hub",
    solution: "Progress, current round, pattern instructions and yarn details sit in one view, and the Home Screen puts the active project first.",
    screens: "Home · Ongoing Project",
  },
];

const PALETTE = ["#FAF6F1", "#D98B78", "#5A3A2A", "#F6E5D7", "#FFFFFF"];

function KnotlyPage({ onBack }: { onBack: () => void }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen font-poppins text-white" style={{ background: "linear-gradient(to bottom, #000000, #001833)" }}>
      <div className="fixed top-4 left-6 z-50">
        <GlassBtn onClick={onBack}>
          <span className="flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            Back
          </span>
        </GlassBtn>
      </div>

      <div className="max-w-5xl mx-auto px-6 pt-28 pb-24">
        {/* ── Hero ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-white/20 bg-white/5 text-sm text-white/70">
            <span className="w-2 h-2 rounded-full bg-[#E9A08C]" />
            Ongoing UI/UX Project
          </div>
          <h1 className="font-poppins text-5xl md:text-7xl mb-4">Knotly</h1>
          <p className="text-2xl md:text-3xl mb-5" style={{ fontFamily: "'Satisfy', cursive", color: "#E9A08C" }}>
            From inspiration to finished project.
          </p>
          <p className="text-white/60 tracking-widest text-sm">PERSONAL UI/UX PROJECT</p>
        </motion.div>

        {/* ── Overview + Problem ── */}
        <FadeUp className="mb-10">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <Card title="Overview">
              <p className="text-lg leading-relaxed text-white/85">
                Knotly is a crochet companion app concept that brings saved patterns and ongoing projects into one simple place.
              </p>
              <p className="text-base leading-relaxed text-white/60 mt-5">
                Crochet is a personal interest of mine, which is why I wanted to design for it.
              </p>
            </Card>
            <Card title="Two Core Problems">
              <ol className="space-y-5 text-lg leading-relaxed text-white/85">
                <li><span className="text-[#E9A08C] font-semibold mr-2">1</span>Patterns and inspiration are scattered across YouTube, Pinterest and Instagram, so saved ones are hard to find again.</li>
                <li><span className="text-[#E9A08C] font-semibold mr-2">2</span>Unfinished projects are hard to follow and resume, from keeping track of rounds to remembering the yarn used.</li>
              </ol>
            </Card>
          </div>
        </FadeUp>

        {/* ── Research ── */}
        <FadeUp className="mb-10">
          <Card
            title="Research"
            badge={
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E9A08C]/30 bg-[#E9A08C]/10 text-[#E9A08C] text-xs md:text-sm font-medium tracking-wider">
                <Sparkles className="w-4 h-4" />
                AI-ASSISTED
              </span>
            }
          >
            <p className="text-lg leading-relaxed text-white/85 mb-8">
              I used AI-assisted desk research to review existing crochet tools: what each does well and where gaps remain.
            </p>

            <div className="grid md:grid-cols-2 gap-4 md:gap-5">
              {COMPETITORS.map((c) => (
                <div key={c.name} className="border border-white/15 rounded-2xl p-6 bg-white/5">
                  <p className="text-xl font-semibold mb-4">{c.name}</p>
                  <p className="text-xs tracking-widest text-[#E9A08C] mb-1">DOES WELL</p>
                  <p className="text-base text-white/80 mb-4">{c.does}</p>
                  <p className="text-xs tracking-widest text-[#E9A08C] mb-1">OPPORTUNITY</p>
                  <p className="text-base text-white/80">{c.gap}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 border-l-2 border-[#E9A08C]/60 pl-5">
              <p className="text-lg font-semibold mb-1">Key insight</p>
              <p className="text-lg leading-relaxed text-white/85">
                Existing tools cover discovery, tracking or stitch help separately. Knotly connects them into one flow, from saving inspiration to continuing a project.
              </p>
            </div>

            <p className="text-sm text-white/50 mt-6">
              Based on publicly available information, not hands-on testing. Findings need validation through user research.
            </p>
          </Card>
        </FadeUp>

        {/* ── User Journey ── */}
        <FadeUp className="mb-10">
          <Card title="User Journey">
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {JOURNEY.map((j, i) => (
                <div key={j.step} className="border border-white/15 rounded-2xl p-5 bg-white/5">
                  <p className="text-xs tracking-widest text-[#E9A08C] mb-2">0{i + 1}</p>
                  <p className="font-semibold text-lg mb-2">{j.step}</p>
                  <p className="text-white/75">{j.text}</p>
                </div>
              ))}
            </div>
          </Card>
        </FadeUp>

        {/* ── Core Features ── */}
        <FadeUp className="mb-10">
          <div className="mb-8">
            <p className="text-2xl font-bold mb-2">Two Core Features</p>
            <p className="text-lg text-white/70">Each one solves one of the two problems.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {CORE_FEATURES.map((f, i) => (
              <div key={f.feature} className="border border-white/20 rounded-[30px] p-8 md:p-10 bg-white/5 backdrop-blur-sm">
                <p className="text-xs tracking-widest text-[#E9A08C] mb-3">PROBLEM {i + 1}</p>
                <p className="text-base text-white/65 mb-6">{f.problem}</p>
                <p className="text-xs tracking-widest text-[#E9A08C] mb-3">FEATURE {i + 1}</p>
                <p className="text-2xl font-semibold mb-3">{f.feature}</p>
                <p className="text-lg leading-relaxed text-white/85 mb-6">{f.solution}</p>
                <p className="text-sm text-white/50 tracking-wide">{f.screens}</p>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* ── Visual Design ── */}
        <FadeUp className="mb-10">
          <Card title="Visual Design">
            <p className="text-lg leading-relaxed text-white/85 mb-10">
              Soft, handcrafted and playful, with enough structure for a functional app.
            </p>

            <div className="grid md:grid-cols-2 gap-10 items-center mb-12">
              <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.25 }} className="rounded-2xl overflow-hidden">
                <img src="/images/knotly/main_img.png" alt="Knotly Logo" className="w-full h-auto object-contain" />
              </motion.div>
              <div>
                <p className="text-xl font-semibold mb-4">Color Palette</p>
                <div className="flex flex-wrap gap-4">
                  {PALETTE.map((hex) => (
                    <div key={hex} className="flex flex-col items-center gap-2">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-black/20 shadow-lg" style={{ background: hex }} />
                      <span className="text-xs font-mono text-white bg-white/10 px-2.5 py-1 rounded-full">{hex}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-xl font-semibold mb-4">Typography</p>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="border border-white/15 rounded-2xl p-6 bg-white/5">
                <p className="text-xs text-white/50 tracking-widest mb-3">DISPLAY / BRAND</p>
                <p className="text-3xl" style={{ fontFamily: "'Playwrite US Trad', cursive" }}>Playwrite US Trad</p>
              </div>
              <div className="border border-white/15 rounded-2xl p-6 bg-white/5">
                <p className="text-xs text-white/50 tracking-widest mb-3">UI / BODY</p>
                <p className="text-3xl" style={{ fontFamily: "'McLaren', sans-serif" }}>McLaren</p>
              </div>
            </div>
          </Card>
        </FadeUp>

        {/* ── Initial Screens ── */}
        <FadeUp className="mb-10">
          <div className="mb-8">
            <p className="text-2xl font-bold mb-2">Initial Screens</p>
            <p className="text-lg text-white/70">The current design direction, still being refined.</p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {KNOTLY_SCREENS.map((screen) => (
              <motion.div
                key={screen.label}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl overflow-hidden border border-white/15 bg-white/5"
              >
                <div className="bg-black/20">
                  <img src={screen.img} alt={screen.label} className="w-full object-contain" />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-lg mb-2">{screen.label}</h3>
                  <p className="text-sm leading-relaxed text-white/65">{screen.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </FadeUp>

        {/* ── Learnings + Next Steps ── */}
        <FadeUp className="mb-12">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <Card title="What I Learned">
              <p className="text-lg leading-relaxed text-white/85">
                Defining the problem and user needs first makes screen and feature decisions much easier. Since the project is ongoing, I'm also learning to iterate instead of finalizing everything at once.
              </p>
            </Card>
            <Card title="Next Steps">
              <ul className="list-disc pl-6 space-y-3 text-lg text-white/85">
                <li>Design the pattern assistance experience.</li>
                <li>Complete the navigation and profile flows.</li>
                <li>Build an interactive prototype.</li>
                <li>Run usability testing and refine.</li>
              </ul>
            </Card>
          </div>
        </FadeUp>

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

export default KnotlyPage;
