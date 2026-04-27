import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Camera,
  Code2,
  Lightbulb,
  Mail,
  Megaphone,
  MessageCircle,
  MousePointer2,
  PenLine,
  Rocket,
  Sparkles,
  Users,
  Wand2,
} from "lucide-react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Creative", href: "#creative" },
  { label: "Contact", href: "#contact" },
];

const skills = [
  { name: "AI experimentation", icon: BrainCircuit },
  { name: "Web development", icon: Code2 },
  { name: "Frontend design", icon: MousePointer2 },
  { name: "Publicity and content ideation", icon: Megaphone },
  { name: "Video/story concepts", icon: Camera },
  { name: "Problem solving", icon: Lightbulb },
  { name: "Team communication", icon: Users },
];

const projects = [
  {
    title: "Zero Waste Website",
    description:
      "A sustainability-focused web experience that makes responsible choices feel clearer, lighter, and easier to act on.",
    tags: ["React", "UX", "Sustainability"],
    href: "#contact",
  },
  {
    title: "AI Educational Video Generator Concept",
    description:
      "A concept for turning lesson content into sharper explainers with visuals, script structure, and student-friendly pacing.",
    tags: ["AI", "Education", "Video"],
    href: "#contact",
  },
  {
    title: "CAD Rendering AI Concept",
    description:
      "An idea for helping product and CAD work feel more presentable through AI-assisted lighting, renders, and style previews.",
    tags: ["AI", "CAD", "Rendering"],
    href: "#contact",
  },
  {
    title: "Valentine Interactive Website",
    description:
      "A playful interactive web project with personality, tiny surprises, and a design-first approach to digital moments.",
    tags: ["Frontend", "Creative Coding", "Interaction"],
    href: "#contact",
  },
  {
    title: "Backend/API School Project",
    description:
      "A school project focused on backend structure, API thinking, and making useful data move cleanly between systems.",
    tags: ["API", "Backend", "School Project"],
    href: "#contact",
  },
];

const creativeStrengths = [
  "Finding the hook that makes people care",
  "Turning rough ideas into presentable concepts",
  "Writing captions, copy, and project blurbs with punch",
  "Improving slides, visuals, and first impressions",
  "Adding humour without making the project feel unserious",
  "Making tech projects feel memorable and human",
];

const contactLinks = [
  { label: "Email", value: "your.email@example.com", href: "mailto:your.email@example.com", icon: Mail },
  { label: "GitHub", value: "github.com/your-username", href: "https://github.com/your-username", icon: Code2 },
  { label: "LinkedIn", value: "linkedin.com/in/your-profile", href: "https://linkedin.com/in/your-profile", icon: Users },
  { label: "Instagram", value: "@yourhandle", href: "https://instagram.com/yourhandle", icon: Camera },
];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0 },
};

function SectionLabel({ children }) {
  return (
    <motion.p
      variants={fadeUp}
      className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/10 px-4 py-2 text-sm font-medium text-blue-100"
    >
      <Sparkles className="h-4 w-4 text-cyanGlow" />
      {children}
    </motion.p>
  );
}

function SectionShell({ id, label, title, children, className = "" }) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`section-container ${className}`}
    >
      <SectionLabel>{label}</SectionLabel>
      <motion.h2 variants={fadeUp} className="section-title">
        {title}
      </motion.h2>
      {children}
    </motion.section>
  );
}

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-ink/60 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-blue-500/20 text-lg font-black text-white ring-1 ring-blue-300/30 transition group-hover:scale-105">
            JA
          </span>
          <span className="hidden text-sm font-semibold text-white/90 sm:block">Joshua Arun</span>
        </a>
        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="rounded-full px-4 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white">
              {item.label}
            </a>
          ))}
        </div>
        <a href="#contact" className="btn btn-small btn-primary">
          Contact
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden px-5 pt-32 sm:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,rgba(69,217,255,0.25),transparent_28%),radial-gradient(circle_at_82%_18%,rgba(79,156,255,0.22),transparent_32%),linear-gradient(135deg,#050816_0%,#071226_48%,#02040d_100%)]" />
      <motion.div
        className="absolute left-[8%] top-36 -z-10 h-48 w-48 rounded-full bg-blue-500/20 blur-3xl"
        animate={{ y: [0, 22, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-24 right-[10%] -z-10 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl"
        animate={{ y: [0, -28, 0], x: [0, 18, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 pb-24 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div initial="hidden" animate="visible" transition={{ staggerChildren: 0.12 }}>
          <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-blue-100 shadow-glow backdrop-blur">
            <Rocket className="h-4 w-4 text-cyanGlow" />
            Creative tech student in Singapore Poly
          </motion.div>
          <motion.h1 variants={fadeUp} className="max-w-5xl text-5xl font-black tracking-tight text-white sm:text-7xl lg:text-8xl">
            Hi, I’m Joshua Arun
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            I build creative tech projects, experiment with AI, and turn chaotic ideas into things people actually want to look at.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#projects" className="btn btn-primary">
              View Projects
              <ArrowUpRight className="h-5 w-5" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
              <Mail className="h-5 w-5" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative"
        >
          <div className="glass-card relative overflow-hidden rounded-[2rem] p-6 shadow-card">
            <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-blue-400/20 blur-2xl" />
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Current mode</p>
                  <h3 className="text-2xl font-bold text-white">Idea Lab</h3>
                </div>
                <Wand2 className="h-9 w-9 text-cyanGlow" />
              </div>
              <div className="space-y-4">
                {["AI education tools", "CAD/rendering AI", "Web projects", "Event publicity"].map((item, index) => (
                  <motion.div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-ink/50 p-4"
                    animate={{ x: [0, index % 2 === 0 ? 8 : -8, 0] }}
                    transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-cyanGlow shadow-[0_0_18px_rgba(69,217,255,0.9)]" />
                    <span className="font-medium text-slate-200">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-ink text-white">
      <Header />
      <Hero />

      <SectionShell id="about" label="About" title="Curious, practical, and slightly allergic to boring ideas.">
        <motion.p variants={fadeUp} className="max-w-3xl text-lg leading-8 text-slate-300">
          I’m a tech student at Singapore Poly who enjoys combining AI, design, storytelling, and practical problem-solving. I like projects that feel useful, look intentional, and have a reason for people to remember them. Whether it is a web idea, a video concept, an AI tool, or a publicity push, I care about making the work feel clear, engaging, and worth clicking.
        </motion.p>
      </SectionShell>

      <SectionShell id="skills" label="Skills" title="A toolkit for building, pitching, and polishing ideas.">
        <motion.div variants={fadeUp} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map(({ name, icon: Icon }) => (
            <div key={name} className="glass-card group rounded-3xl p-5 transition hover:-translate-y-1 hover:border-blue-300/40">
              <Icon className="mb-5 h-8 w-8 text-cyanGlow transition group-hover:scale-110" />
              <h3 className="text-lg font-semibold text-white">{name}</h3>
            </div>
          ))}
        </motion.div>
      </SectionShell>

      <SectionShell id="projects" label="Projects" title="Polished experiments, concepts, and school builds.">
        <motion.div variants={fadeUp} className="grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className="glass-card group relative overflow-hidden rounded-[2rem] p-6"
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
            >
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-blue-400/10 blur-2xl transition group-hover:bg-blue-400/20" />
              <p className="mb-4 text-sm font-semibold text-blue-200">0{index + 1}</p>
              <h3 className="text-2xl font-bold text-white">{project.title}</h3>
              <p className="mt-4 min-h-20 leading-7 text-slate-300">{project.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-blue-300/20 bg-blue-300/10 px-3 py-1 text-sm text-blue-100">
                    {tag}
                  </span>
                ))}
              </div>
              <a href={project.href} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyanGlow transition hover:gap-3">
                View More
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.article>
          ))}
        </motion.div>
      </SectionShell>

      <SectionShell id="creative" label="Publicity / Creative Strengths" title="Making ideas feel sharper, more clickable, and more alive.">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div variants={fadeUp} className="glass-card rounded-[2rem] p-7">
            <PenLine className="mb-6 h-10 w-10 text-cyanGlow" />
            <p className="text-lg leading-8 text-slate-300">
              I’m strong at finding the angle that makes a project easier to understand and more fun to share. That includes hooks, captions, content ideas, visual direction, humour, and the little presentation choices that stop good work from feeling flat.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} className="grid gap-3 sm:grid-cols-2">
            {creativeStrengths.map((strength) => (
              <div key={strength} className="rounded-3xl border border-white/10 bg-white/[0.05] p-5 text-slate-200 backdrop-blur">
                {strength}
              </div>
            ))}
          </motion.div>
        </div>
      </SectionShell>

      <SectionShell id="contact" label="Contact" title="Have a project, idea, event, or mildly chaotic concept?">
        <motion.div variants={fadeUp} className="glass-card rounded-[2rem] p-7">
          <div className="grid gap-4 md:grid-cols-2">
            {contactLinks.map(({ label, value, href, icon: Icon }) => (
              <a key={label} href={href} className="group flex items-center gap-4 rounded-3xl border border-white/10 bg-ink/40 p-5 transition hover:border-blue-300/40 hover:bg-blue-500/10">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-400/15 text-cyanGlow">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-slate-400">{label}</span>
                  <span className="block font-semibold text-white group-hover:text-cyanGlow">{value}</span>
                </span>
              </a>
            ))}
          </div>
          <div className="mt-7 flex flex-col gap-4 rounded-3xl border border-blue-300/20 bg-blue-300/10 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-bold text-white">Ready to make something engaging?</h3>
              <p className="mt-1 text-sm text-slate-300">Replace the placeholders with real links when you are ready to launch.</p>
            </div>
            <a href="mailto:your.email@example.com" className="btn btn-primary">
              Say Hello
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </motion.div>
      </SectionShell>

      <footer className="px-5 pb-10 pt-4 text-center text-sm text-slate-500 sm:px-8">
        Built for Joshua Arun with React, Tailwind CSS, Framer Motion, and a healthy respect for good ideas.
      </footer>
    </main>
  );
}

export default App;
