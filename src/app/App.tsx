import { useState, useEffect, useLayoutEffect, ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Linkedin, Github, Mail, ArrowUp, ChevronDown, ExternalLink } from "lucide-react";
import KnotlyPage from "./components/KnotlyPage";
import BrandingPage from "./components/BrandingPage";
import LaundryPage from "./components/LaundryPage";
import { FadeUp, GlassBtn } from "./components/shared";
// ════════════════════════════════════════════
//  Shared utilities
// ════════════════════════════════════════════

type Page = "home" | "branding" | "laundry" | "knotly";

// Remembers where the user was on the home page so "Back" returns them there
let savedHomeScrollY = 0;

const HERO_ROLES = [
  "UI/UX Designer",
  "Product Designer",
  "Frontend Developer",
  "Visual Designer",
];

function TypingRoles() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">("typing");

  useEffect(() => {
    const currentRole = HERO_ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (text.length < currentRole.length) {
        timeout = setTimeout(() => setText(currentRole.slice(0, text.length + 1)), 90);
      } else {
        timeout = setTimeout(() => setPhase("pausing"), 1400);
      }
    } else if (phase === "pausing") {
      timeout = setTimeout(() => setPhase("deleting"), 900);
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(currentRole.slice(0, text.length - 1)), 45);
      } else {
        timeout = setTimeout(() => {
          setRoleIndex((i) => (i + 1) % HERO_ROLES.length);
          setPhase("typing");
        }, 300);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, phase, roleIndex]);

  return (
    <span className="inline-block">
      {text}
      <motion.span
        aria-hidden="true"
        className="inline-block w-[0.06em] ml-1 align-middle bg-current"
        style={{ height: "0.85em" }}
        animate={{ opacity: [1, 1, 0, 0] }}
        transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1], ease: "linear" }}
      />
    </span>
  );
}

// Section heading
function SectionHeading({ children, eyebrow, className = "mb-14 md:mb-20" }: { children: ReactNode; eyebrow?: string; className?: string }) {
  return (
    <FadeUp className={className}>
      {eyebrow && (
        <p className="text-center text-xs md:text-sm tracking-[0.35em] uppercase text-blue-200/60 mb-4">{eyebrow}</p>
      )}
      <h2 className="font-itim text-5xl sm:text-6xl md:text-7xl text-center text-white leading-tight">
        {children}
      </h2>
      <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-blue-300/60 to-transparent" />
    </FadeUp>
  );
}

// Expandable accordion card
function Accordion({ title, meta, children }: { title: string; meta?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      layout
      className={`border rounded-[28px] overflow-hidden backdrop-blur-sm transition-colors duration-300 ${
        open ? "border-blue-300/40 bg-white/[0.07]" : "border-white/25 bg-white/5 hover:border-white/40"
      }`}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 px-6 md:px-10 py-6 md:py-8 text-left"
      >
        <span className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-4">
          <span className="font-itim text-2xl md:text-3xl text-white">{title}</span>
          {meta && <span className="text-sm text-white/45 tracking-wide">{meta}</span>}
        </span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }} className="flex-shrink-0">
          <ChevronDown className="w-6 h-6 text-white/70" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-6 md:px-10 pb-8 md:pb-10 pt-2">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Project card (reused for every project)
type ProjectCardProps = {
  year: string;
  status: "ONGOING" | "COMPLETED";
  image: string;
  alt: string;
  title: string;
  description: string;
  onDetails: () => void;
};

function ProjectCard({ year, status, image, alt, title, description, onDetails }: ProjectCardProps) {
  const color = status === "ONGOING" ? "#E9A08C" : "#86EFAC";
  return (
    <FadeUp delay={0.1}>
      <motion.div
        whileHover={{ borderColor: "rgba(147,197,253,0.4)" }}
        className="border border-white/20 rounded-[30px] p-6 sm:p-8 md:p-12 bg-white/5 backdrop-blur-sm flex flex-col md:flex-row gap-8 md:gap-12 items-center md:items-start"
      >
        <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.25 }} className="w-full md:w-80 flex-shrink-0">
          <img src={image} alt={alt} className="w-full rounded-2xl shadow-2xl object-cover" />
        </motion.div>

        <div className="flex-1 w-full">
          {/* Status + year */}
          <div className="flex items-center justify-between gap-4 mb-5">
            <span
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs md:text-sm font-medium tracking-wider"
              style={{ borderColor: `${color}4D`, backgroundColor: `${color}1A`, color }}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
              {status}
            </span>
            <span className="text-lg md:text-xl font-medium text-white/60">{year}</span>
          </div>

          <h3 className="font-itim text-3xl md:text-4xl mb-5 leading-snug">{title}</h3>
          <p className="text-base md:text-lg leading-relaxed text-white/80 mb-8 md:mb-10">{description}</p>

          <div className="flex flex-wrap gap-4 md:gap-5">
            <GlassBtn onClick={onDetails}>
              <span className="flex items-center gap-2">
                More Details
                <ExternalLink className="w-4 h-4" />
              </span>
            </GlassBtn>
          </div>
        </div>
      </motion.div>
    </FadeUp>
  );
}

// Nav links, in the same order as the sections on the page
// (what recruiters look for first: work → experience → skills → background → contact)
const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "About Me", id: "about" },
  { label: "Contact Me", id: "contact" },
];

const SKILLS = [
  { title: "UI/UX Design", items: ["Figma", "Prototyping", "Wireframing", "User-Centered Design"] },
  { title: "Development", items: ["HTML", "CSS", "JavaScript", "MERN Stack", "Responsive Design"] },
  { title: "Programming", items: ["C", "Python", "Java"] },
  { title: "Visual Design & Photo Editing", items: ["Canva", "GIMP", "Snapseed", "Poster Design"] },
];

const CERTS = [
  {
    img: "/images/certificates/ux_design.png",
    title: "User Experience Design Fundamentals (IBM SkillBuild)"
  },
  
  {
    img: "/images/certificates/psychology_nptel.png",
    title: "Psychology of Personality and Individual Differences (NPTEL)"
  },
  {
    img: "/images/certificates/aws.png",
    title: "AWS Cloud Practitioner Essential (Simplilearn)"
  },
  {
    img: "/images/certificates/design_implementation.png",
    title: "Design & Implementation of Human-Computer Interfaces (NPTEL)"
  },
  
  {
    img: "/images/certificates/tcs_ion.png",
    title: "TCS iON Career Edge - Young Professional"
  },
  {
    img: "/images/certificates/learn_to_program.png",
    title: "Learn to Program: the Fundamentals (Coursera)"
  },
];
const EDUCATION = [
  {
    school: "St Joseph Engineering College, Mangalore",
    degree: "Bachelor of Engineering — Computer Science & Engineering",
    detail: "2023 – 2027, in progress",
    score: "8.69 CGPA",
  },
  {
    school: "Viveka PU College, Kota, Udupi",
    degree: "PUC — PCMB",
    detail: "2021 – 2023",
    score: "94%",
  },
  {
    school: "Little Rock Indian School, Brahmavar",
    degree: "10th Standard",
    detail: "2021",
    score: "92.6%",
  },
];

const INTERESTS: { label: string; href?: string }[] = [
  { label: "Photography", href: "https://www.instagram.com/_lewis_clicks_/" },
  { label: "Singing", href: "https://youtube.com/@lewisstudioofficial" },
  { label: "Crocheting" },
  { label: "Drawing" },
  { label: "Playing Instruments" },
];

// ════════════════════════════════════════════
//  Page: Main portfolio
// ════════════════════════════════════════════
function Portfolio({ navigate }: { navigate: (p: Page) => void }) {
  const [activeSection, setActiveSection] = useState("home");
  const [showTop, setShowTop] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Restore the previous scroll position when coming back from a project page
  useLayoutEffect(() => {
    window.scrollTo({ top: savedHomeScrollY, behavior: "instant" as ScrollBehavior });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 500);
      const mid = window.scrollY + window.innerHeight / 3;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= mid) { setActiveSection(NAV_LINKS[i].id); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen font-poppins text-white scroll-smooth" style={{ background: "linear-gradient(to bottom,#000 0%,#001833 100%)" }}>

      {/* ── NAVIGATION ── */}
      <nav className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="
            bg-[rgba(118,182,255,0.18)]
            backdrop-blur-xl
            rounded-[40px]
            px-5 md:px-16
            py-3 md:py-5
            flex flex-wrap justify-center items-center
            gap-x-4 gap-y-2 md:gap-12
            pointer-events-auto
            border border-white/20
            shadow-[0_8px_32px_rgba(118,182,255,0.15)]
          "
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`text-xs md:text-lg whitespace-nowrap transition-all duration-300 hover:text-blue-200 ${
                activeSection === link.id ? "font-bold text-white" : "font-medium text-white/70"
              }`}
            >
              {link.label}
            </button>
          ))}
        </motion.div>
      </nav>


      {/* ── HERO ── */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-28 pb-16 px-6 md:px-12">
        <div className="max-w-7xl w-full flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 text-right"
          >
            {/* Animated greeting */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="font-poppins text-white/50 tracking-[0.3em] text-sm mb-4 uppercase"
            >
              Welcome to my portfolio
            </motion.p>
            <h1 className="font-itim text-5xl sm:text-6xl md:text-7xl xl:text-[5.5rem] leading-tight mb-12">
              <span className="block">Hello,</span>
              <span className="block whitespace-nowrap">I'm Manvitha Lewis,</span>
              <motion.span
                className="text-[#ff9d9d]"
                animate={{ opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                a <TypingRoles />
              </motion.span>
            </h1>
            <div className="flex flex-wrap gap-5 justify-end">
              <GlassBtn onClick={() => scrollTo("projects")}>See My Projects</GlassBtn>
              <GlassBtn onClick={() => window.open("public/resume/Manvitha_Lewis_Resume.pdf", "_blank")}> My Resume </GlassBtn>
            </div>
          </motion.div>

          <motion.div
  initial={{ opacity: 0, scale: 0.85 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
  className="relative w-full max-w-[320px] md:w-[450px] xl:w-[550px] flex-shrink-0"
>
  {/* glow behind image */}
  <div className="absolute inset-0 bg-blue-400/20 blur-[100px] rounded-full" />

  <motion.img
  src="/images/about/man.jpeg"
  alt="Manvitha Lewis"
  className="
  relative z-10
  w-full
  object-contain
  [mask-image:linear-gradient(to_bottom,transparent_0%,white_15%,white_85%,transparent_100%),linear-gradient(to_right,transparent_0%,white_15%,white_85%,transparent_100%)]
  [mask-composite:intersect]
  [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,white_15%,white_85%,transparent_100%),linear-gradient(to_right,transparent_0%,white_15%,white_85%,transparent_100%)]
  [-webkit-mask-composite:source-in]
"
  animate={{ y: [0, -16, 0] }}
  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
/>
</motion.div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="py-24 md:py-32 px-6 md:px-12 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <SectionHeading eyebrow="Selected work">Projects</SectionHeading>

          <div className="space-y-10 md:space-y-14">
            <ProjectCard
              year="2026"
              status="ONGOING"
              image="/images/knotly/main_img.png"
              alt="Knotly - Crochet Companion App"
              title="Knotly — A Crochet Companion App"
              description="A crochet companion app designed to help crocheters save patterns, understand instructions, track ongoing projects, and organize the things they want to create in one place."
              onDetails={() => navigate("knotly")}
            />

            <ProjectCard
              year="2026"
              status="COMPLETED"
              image="/images/projects/laundry_system.png"
              alt="i-laundroid"
              title="i-Laundroid: A Laundry Management System"
              description="Designed the complete user interface for a laundry management web application, including dashboard, order management, customer management, billing, and reporting modules."
              onDetails={() => navigate("laundry")}
            />

            <ProjectCard
              year="2025"
              status="COMPLETED"
              image="/images/projects/sugar_and_lace.png"
              alt="Sugar & Lace"
              title="Sugar & Lace — Home Bakery Landing Page"
              description="Designed a user-friendly bakery landing page in Figma, focusing on a clean layout, strong visual branding, and smooth user experience. The design emphasizes clear product categorization, custom cake ordering, and intuitive interaction."
              onDetails={() => navigate("branding")}
            />
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" className="py-24 md:py-32 px-6 md:px-12 scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <SectionHeading eyebrow="Where I've contributed">Experience</SectionHeading>
          <FadeUp delay={0.1}>
            <motion.div
              whileHover={{ borderColor: "rgba(147,197,253,0.5)" }}
              className="border border-white/25 rounded-[30px] px-6 sm:px-10 md:px-16 py-10 md:py-14 bg-white/5 backdrop-blur-sm"
            >
              <p className="text-xl md:text-2xl text-center font-semibold tracking-wide leading-snug mb-3">
                Discipline Head | UI/UX Designer @ Nucleus SJEC
              </p>
              <p className="text-sm md:text-base text-center text-white/50 tracking-widest mb-10 md:mb-12">January 2026 – November 2026</p>
              <div className="space-y-6 max-w-3xl mx-auto">
                <p className="text-base md:text-lg text-center leading-relaxed text-white/80">
                  As the Discipline Head and UI/UX Designer at Nucleus Club, I contributed to both event management and creative design initiatives. I oversaw the coordination and smooth execution of club activities while ensuring effective collaboration.
                </p>
                <p className="text-base md:text-lg text-center leading-relaxed text-white/80">
                  {"On the design front, I created user-focused digital assets, promotional materials, and interface designs that enhanced the club's visual identity. This role strengthened my leadership, communication, and design skills."}
                </p>
              </div>
              <div className="flex justify-center mt-10 md:mt-12">
                <GlassBtn onClick={() => navigate("laundry")}>
                  <span className="flex items-center gap-2">See my work <ExternalLink className="w-4 h-4" /></span>
                </GlassBtn>
              </div>
            </motion.div>
          </FadeUp>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" className="py-24 md:py-32 px-6 md:px-12 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <SectionHeading eyebrow="What I work with">My Skills</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {SKILLS.map((skill, i) => (
              <FadeUp key={i} delay={i * 0.08}>
                <motion.div
                  whileHover={{ scale: 1.02, borderColor: "rgba(147,197,253,0.7)" }}
                  transition={{ duration: 0.2 }}
                  className="border border-white/25 rounded-[30px] px-6 md:px-10 py-8 md:py-10 text-center bg-white/5 backdrop-blur-sm h-full cursor-default"
                >
                  <p className="text-xl md:text-2xl font-semibold mb-6">{skill.title}</p>
                  <div className="flex flex-wrap justify-center gap-3">
                    {skill.items.map((item) => (
                      <span key={item} className="px-4 py-2 rounded-full border border-white/20 bg-white/5 text-sm md:text-base text-white/80">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-24 md:py-32 px-6 md:px-12 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <SectionHeading eyebrow="Get to know me">About Me</SectionHeading>

          {/* Short bio */}
          <FadeUp className="mb-10 md:mb-12">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-14 border border-white/20 rounded-[30px] p-8 md:p-14 bg-white/5 backdrop-blur-sm">
              <img src="/images/about/man.jpeg" alt="Manvitha" className="w-44 md:w-64 object-contain flex-shrink-0" />
              <div className="space-y-5 text-base md:text-lg leading-relaxed text-white/85">
                <p>{"I'm Manvitha Lewis, a UI/UX Designer passionate about creating simple, user-centered digital experiences."}</p>
                <p>{"Currently pursuing a B.E. in Computer Science Engineering, I combine creativity with technical thinking to design intuitive and visually appealing solutions."}</p>
                <p>I strive to create designs that are not only functional but also meaningful and engaging.</p>
              </div>
            </div>
          </FadeUp>

          <div className="space-y-6 md:space-y-8">
            {/* Education */}
            <FadeUp delay={0.1}>
              <Accordion title="Education">
                <div className="space-y-5">
                  {EDUCATION.map((edu, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="border border-white/20 rounded-2xl px-6 md:px-8 py-6 bg-white/5"
                    >
                      <p className="text-white/60 italic text-base mb-2">{edu.school}</p>
                      <p className="font-semibold text-lg mb-2">{edu.degree}</p>
                      <p className="text-white/70">{edu.detail} <span className="text-white/90 font-medium">· {edu.score}</span></p>
                    </motion.div>
                  ))}
                </div>
              </Accordion>
            </FadeUp>

            {/* Interests */}
            <FadeUp delay={0.15}>
              <Accordion title="Interests">
                <div className="flex flex-wrap justify-center gap-3 md:gap-4 py-2">
                  {INTERESTS.map((item, i) => {
                    const cls = "inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 bg-white/5 text-base md:text-lg text-white/80";
                    return item.href ? (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.06 }}
                        whileHover={{ scale: 1.05 }}
                        className={`${cls} hover:bg-white/15 hover:border-blue-300/50 hover:text-white transition-colors`}
                      >
                        {item.label}
                        <ExternalLink className="w-4 h-4 text-white/60" />
                      </motion.a>
                    ) : (
                      <motion.span
                        key={item.label}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className={cls}
                      >
                        {item.label}
                      </motion.span>
                    );
                  })}
                </div>
              </Accordion>
            </FadeUp>

            {/* Certifications */}
            <FadeUp delay={0.2}>
              <Accordion title="Certifications" meta={`${CERTS.length} certificates`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  {CERTS.map((cert, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                      whileHover={{ scale: 1.02 }}
                      className="flex flex-col h-full text-center border border-white/15 rounded-3xl p-4 md:p-5 bg-white/5"
                    >
                      <div className="h-[220px] md:h-[250px] flex items-center justify-center">
                        <img
                          src={cert.img}
                          alt={cert.title}
                          onClick={() => setSelectedImage(cert.img)}
                          className="max-h-full w-full rounded-2xl shadow-lg object-contain cursor-zoom-in"
                        />
                      </div>
                      <p className="mt-5 px-2 text-sm md:text-base leading-snug tracking-wide text-white/75">
                        {cert.title}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </Accordion>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-24 md:py-32 px-6 md:px-12 scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <SectionHeading eyebrow="Let's work together">Contact Me</SectionHeading>

          <FadeUp delay={0.1}>
            <div className="text-center">
              <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto">
                I'm always open to discussing new opportunities, collaborations, internships, and creative projects.
                <br />
                Feel free to reach out anytime!
              </p>
              <GlassBtn
                onClick={() => (window.location.href = "mailto:manvithajlewis05@gmail.com?subject=Let's Connect")}
                accent
                className="px-10 py-4"
              >
                Email Me
              </GlassBtn>
            </div>
          </FadeUp>

          <FadeUp delay={0.2} className="mt-16 text-center">
            <div className="flex items-center gap-5 mb-10">
              <div className="flex-1 h-px bg-white/25" />
              <span className="text-base tracking-[0.4em] font-thin">OR</span>
              <div className="flex-1 h-px bg-white/25" />
            </div>
            <p className="text-base md:text-lg tracking-[0.3em] font-thin mb-8 text-white/70">Connect with me on:</p>
            <div className="flex gap-6 md:gap-8 justify-center">
              {[
                { icon: <Linkedin className="w-8 h-8" />, href: "https://in.linkedin.com/in/manvitha-lewis", label: "LinkedIn" },
                { icon: <Github className="w-8 h-8" />, href: "https://github.com/manvithalewis", label: "GitHub" },
                { icon: <Mail className="w-8 h-8" />, href: "mailto:manvithajlewis05@gmail.com", label: "Email" },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  whileHover={{ scale: 1.2, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="p-4 rounded-full bg-white/10 backdrop-blur border border-white/20 hover:bg-white/20 transition-colors"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/20 py-10 text-center">
        <p className="text-sm tracking-[0.25em] text-white/40 font-thin leading-loose">
          @2026 Manvitha Lewis. All rights reserved<br />
          Designed & Built with passion.
        </p>
      </footer>

      {/* ── Scroll to top ── */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.12 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-8 right-8 z-40 w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/25 flex items-center justify-center hover:bg-white/20 transition-colors shadow-lg"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
      <AnimatePresence>
  {selectedImage && (
    <motion.div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setSelectedImage(null)}
    >
      <button
        onClick={() => setSelectedImage(null)}
        className="absolute top-6 right-8 text-white text-5xl z-[1000]"
      >
        ×
      </button>

      <motion.img
        src={selectedImage}
        alt="Preview"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.8 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="max-w-[95vw] max-h-[95vh] rounded-3xl shadow-2xl"
      />
    </motion.div>
  )}
</AnimatePresence>
    </div>
  );
}

// ════════════════════════════════════════════
//  Root: handles page routing
// ════════════════════════════════════════════
// ── Simple hash routing: #/knotly, #/laundry, #/branding (home = #/) ──
const PAGES: Page[] = ["home", "branding", "laundry", "knotly"];
let navigatedInApp = false;

function pageFromHash(): Page {
  const name = window.location.hash.replace(/^#\/?/, "") as Page;
  return PAGES.includes(name) ? name : "home";
}

export default function App() {
  const [page, setPage] = useState<Page>(pageFromHash);

  // Keep the page in sync with the URL, so the browser back/forward buttons work
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    const onHashChange = () => setPage(pageFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Project pages start at the top; the home page restores its own position
  useEffect(() => {
    if (page !== "home") window.scrollTo(0, 0);
  }, [page]);

  const navigate = (next: Page) => {
    if (page === "home") savedHomeScrollY = window.scrollY;
    navigatedInApp = true;
    window.location.hash = next === "home" ? "#/" : `#/${next}`;
  };

  // In-app "Back" buttons behave exactly like the browser back button
  const goBack = () => {
    if (navigatedInApp) window.history.back();
    else window.location.hash = "#/";
  };

  return (
    <AnimatePresence mode="wait">
      {page === "home" && (
        <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          <Portfolio navigate={navigate} />
        </motion.div>
      )}
      {page === "branding" && (
        <motion.div key="branding" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          <BrandingPage onBack={goBack} />
        </motion.div>
      )}
      {page === "laundry" && (
        <motion.div key="laundry" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          <LaundryPage onBack={goBack} />
        </motion.div>
      )}
      {page === "knotly" && (
        <motion.div key="knotly" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          <KnotlyPage onBack={goBack} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
