import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Rocket, Sun, Code, Navigation, ArrowRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Cloud Energy",
    category: "Clean Energy Infrastructure",
    description: "A digital capacity-reservation platform for renewable-energy generation, battery storage and energy-management infrastructure for commercial and industrial users.",
    tags: ["Renewable Energy", "BESS", "Energy Infrastructure"],
    icon: Sun,
    featured: true,
    link: "/cloud-energy/",
  },
  {
    id: 2,
    title: "Sthapana Technologies",
    category: "AI, Enterprise & Defence Technology",
    description: "Building applied AI systems, enterprise software and technology platforms, including work in defence navigation and autonomous systems.",
    tags: ["AI", "Enterprise", "Defence Tech"],
    icon: Rocket,
    featured: true,
    link: "https://www.sthapanatechnologies.com",
  },
  {
    id: 3,
    title: "FinAI",
    category: "Agentic Finance OS",
    description: "An AI-native finance operating system focused on controllership, cash forecasting, reconciliation, AP/AR, anomaly detection and explainable financial intelligence.",
    tags: ["Agentic AI", "Finance", "SaaS"],
    icon: Brain,
    featured: false,
    link: "/finai/",
  },
  {
    id: 4,
    title: "Celestially Referenced Navigation",
    category: "Defence Technology",
    description: "Research and product development around celestially referenced, integrity-bounded navigation for defence and autonomous platforms.",
    tags: ["Navigation", "Autonomy", "Defence"],
    icon: Navigation,
    featured: false,
    link: "/defence-technology/",
  },
  {
    id: 5,
    title: "WapVenture",
    category: "Digital & Enterprise Products",
    description: "Technology and software solutions for businesses, spanning enterprise platforms, automation and digital transformation.",
    tags: ["Software", "Enterprise", "Digital"],
    icon: Code,
    featured: false,
    link: "https://www.wapventure.com",
  },
];

export function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding relative" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(200_80%_55%/0.04),transparent_50%)]" />
      <div className="container-wide relative z-10">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">Ventures & Work</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">What Shreyansh Singh Is Building</h2>
          <p className="text-muted-foreground text-lg">
            Ventures and technology spanning artificial intelligence, finance software, renewable energy,
            defence navigation and enterprise systems.
          </p>
        </motion.div>

        <motion.article initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] gap-8 items-center p-6 md:p-10 rounded-3xl glass mb-12 overflow-hidden" aria-labelledby="cloud-energy-loi-title">
          <div>
            <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">Latest Accomplishment · November 2026</span>
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-primary mb-3">US$500 million</p>
            <h3 id="cloud-energy-loi-title" className="text-2xl md:text-3xl font-bold mb-4">Cloud Energy × USD.SOLAR — Signed Investment LOI</h3>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              Signed a letter of intent with USD.SOLAR outlining a proposed US$500 million equity investment programme for solar energy infrastructure. This marks a significant milestone in Cloud Energy's mission to originate, develop and finance scalable clean-energy projects.
            </p>
            <p className="text-sm text-muted-foreground mb-6">The LOI is non-binding; individual investments are subject to project due diligence, approvals and definitive agreements.</p>
            <a href="/cloud-energy/" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">Explore Cloud Energy <ArrowRight className="w-4 h-4" /></a>
          </div>
          <figure className="rounded-2xl overflow-hidden bg-secondary">
            <img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3JNSn6AW1r6aYkoT0BwdA7n8hWR/59428597-f688-4097-83af-73c0235be580.jpg" alt="Photograph commemorating the Cloud Energy and USD.SOLAR LOI milestone" width="1056" height="1408" loading="lazy" decoding="async" className="w-full h-auto max-h-[480px] object-contain" />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground text-center">Cloud Energy · Investment programme milestone</figcaption>
          </figure>
        </motion.article>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {projects.filter(p => p.featured).map((project, index) => (
            <motion.a key={project.id} href={project.link} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 * index }} className="group relative p-8 lg:p-10 rounded-3xl glass hover-glow overflow-hidden block">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-primary/15 to-transparent rounded-bl-full transition-all duration-500 group-hover:w-48 group-hover:h-48" />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <project.icon className="w-7 h-7 text-primary" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
                </div>
                <p className="text-sm text-primary mb-2">{project.category}</p>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => <span key={tag} className="text-xs px-3 py-1 rounded-full bg-secondary text-muted-foreground">{tag}</span>)}
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.filter(p => !p.featured).map((project, index) => (
            <motion.a key={project.id} href={project.link} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 + 0.1 * index }} className="group p-6 rounded-2xl glass hover-glow block">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                  <project.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-primary mb-1">{project.category}</p>
                  <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
