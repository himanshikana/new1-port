import { motion } from "framer-motion";

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

const categories: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
      { name: "Python", level: 92 },
      { name: "JavaScript", level: 80 },
      { name: "SQL", level: 85 },
      { name: "TypeScript", level: 72 },
    ],
  },
  {
    title: "AI & Data Science",
    skills: [
      { name: "Machine Learning", level: 90 },
      { name: "Deep Learning", level: 82 },
      { name: "Data Analysis", level: 88 },
      { name: "NLP", level: 75 },
    ],
  },
  {
    title: "Frameworks & Tools",
    skills: [
      { name: "React", level: 78 },
      { name: "Node.js", level: 74 },
      { name: "TensorFlow / PyTorch", level: 80 },
      { name: "APIs & REST", level: 82 },
    ],
  },
];

const RadialProgress = ({ skill, delay }: { skill: Skill; delay: number }) => {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="flex flex-col items-center gap-2"
    >
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            strokeWidth="4"
            className="stroke-secondary"
          />
          <motion.circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            className="stroke-primary"
            initial={{ strokeDashoffset: circumference }}
            whileInView={{
              strokeDashoffset: circumference - (skill.level / 100) * circumference,
            }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: delay + 0.2, ease: "easeOut" }}
            strokeDasharray={circumference}
            style={{
              filter: "drop-shadow(0 0 6px hsl(185 100% 50% / 0.4))",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-sm font-bold text-primary">{skill.level}%</span>
        </div>
      </div>
      <span className="text-xs font-heading uppercase tracking-wider text-muted-foreground text-center">
        {skill.name}
      </span>
    </motion.div>
  );
};

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading text-center mb-16"
        >
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {categories.map((cat, ci) => (
            <motion.div
              key={ci}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1 }}
              className="glass-card-hover p-8"
            >
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-primary text-center mb-8">
                {cat.title}
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {cat.skills.map((skill, si) => (
                  <RadialProgress
                    key={si}
                    skill={skill}
                    delay={ci * 0.1 + si * 0.1}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
