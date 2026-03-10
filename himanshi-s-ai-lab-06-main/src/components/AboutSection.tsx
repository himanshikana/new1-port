import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Sparkles } from "lucide-react";

const AboutSection = () => {
  const items = [
    {
      icon: GraduationCap,
      title: "Education",
      desc: "Final Year B.Tech CSE Student at Sri Venkateshwara College of Engineering and Technology, specializing in Data Science & Artificial Intelligence.",
    },
    {
      icon: Briefcase,
      title: "Current Internship",
      desc: "Working at Strydo Technologies, applying machine learning and data engineering to solve real-world problems at scale.",
    },
    {
      icon: Sparkles,
      title: "My Mission",
      desc: "Building intelligent, data-driven systems that bridge the gap between raw data and meaningful impact. From predictive models to full-stack AI applications.",
    },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 particle-grid opacity-10" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading text-center mb-16"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-card-hover p-8 text-center group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors">
                <item.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
