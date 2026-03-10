import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  problem: string;
  tech: string[];
  github: string;
}

const projects: Project[] = [
  {
    title: "Real-Time Fuel Prediction",
    description: "ML model that predicts fuel consumption in real-time using vehicle sensor data and environmental factors.",
    problem: "Vehicles waste fuel due to lack of real-time consumption insights, leading to increased costs and emissions.",
    tech: ["Python", "Scikit-learn", "Pandas", "Flask"],
    github: "https://github.com/",
  },
  {
    title: "Smart AI Museum",
    description: "An AI-powered virtual museum experience with intelligent guides and personalized exhibit recommendations.",
    problem: "Traditional museums lack personalization, failing to engage visitors based on their interests.",
    tech: ["React", "Node.js", "TensorFlow", "NLP"],
    github: "https://github.com/",
  },
  {
    title: "Groundwater Irrigation",
    description: "Predictive analytics system for groundwater levels to optimize agricultural irrigation schedules.",
    problem: "Farmers over-extract groundwater due to lack of data-driven irrigation planning tools.",
    tech: ["Python", "Deep Learning", "GIS", "APIs"],
    github: "https://github.com/",
  },
  {
    title: "Jaicob – DS Chatbot",
    description: "An intelligent chatbot specialized in data science concepts, helping students learn ML and AI interactively.",
    problem: "Students struggle to get quick, contextual answers to complex data science questions.",
    tech: ["Python", "NLP", "Transformers", "Flask"],
    github: "https://github.com/",
  },
  {
    title: "Fake Voice Detection",
    description: "Deep learning model to detect AI-generated fake voices and deepfake audio in real-time.",
    problem: "Rising deepfake audio threats demand robust detection systems for security and trust.",
    tech: ["Python", "PyTorch", "Audio Processing", "CNN"],
    github: "https://github.com/",
  },
  {
    title: "Daily Transactions",
    description: "Full-stack personal finance tracker with data visualization and spending pattern analysis.",
    problem: "People lack clear visibility into daily spending habits and financial patterns.",
    tech: ["React", "Node.js", "SQL", "Chart.js"],
    github: "https://github.com/",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 particle-grid opacity-10" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading text-center mb-16"
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card-hover p-6 flex flex-col group"
            >
              {/* Header accent line */}
              <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent mb-5" />

              <h3 className="font-display text-sm font-bold tracking-wider text-foreground mb-3 group-hover:neon-text transition-all">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-3 flex-1">
                {project.description}
              </p>
              <div className="glass-card p-3 rounded-lg mb-4">
                <p className="text-xs text-muted-foreground">
                  <span className="text-primary font-heading font-semibold uppercase text-[10px] tracking-wider">
                    Problem:{" "}
                  </span>
                  {project.problem}
                </p>
              </div>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((t, ti) => (
                  <span
                    key={ti}
                    className="text-[10px] font-heading uppercase tracking-wider px-2.5 py-1 rounded-full border border-primary/20 text-primary bg-primary/5"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-heading uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github size={14} />
                  Source
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-heading uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink size={14} />
                  Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
