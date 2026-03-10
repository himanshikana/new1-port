import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ChevronDown } from "lucide-react";
import profileImg from "@/assets/profile.png";
import heroBg from "@/assets/hero-bg.jpg";

const roles = ["Data Scientist", "AI Engineer", "Full Stack Developer"];

const HeroSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(currentRole.slice(0, text.length + 1));
          if (text.length + 1 === currentRole.length) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setText(currentRole.slice(0, text.length - 1));
          if (text.length === 0) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  const stats = [
    { label: "Projects Built", value: "10+" },
    { label: "Datasets Analyzed", value: "50+" },
    { label: "GitHub Commits", value: "500+" },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 particle-grid opacity-30" />
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <p className="font-heading text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Welcome to my digital space
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 leading-tight">
              <span className="text-foreground">Hi, I'm </span>
              <span className="neon-text">Himanshi</span>
            </h1>
            <div className="h-12 md:h-14 flex items-center justify-center lg:justify-start mb-6">
              <span className="text-xl md:text-2xl font-heading font-semibold gradient-text">
                {text}
              </span>
              <span className="w-[3px] h-7 bg-primary ml-1 animate-pulse-glow" />
            </div>
            <p className="text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
              Final year CSE student passionate about building intelligent systems 
              that transform data into actionable insights. Currently interning at 
              Strydo Technologies.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-4 justify-center lg:justify-start mb-10">
              {[
                { icon: Github, href: "https://github.com/" },
                { icon: Linkedin, href: "https://linkedin.com/" },
                { icon: Mail, href: "#contact" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="glass-card-hover p-3 rounded-full text-muted-foreground hover:text-primary"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>

            {/* Stats */}
            <div className="flex gap-6 justify-center lg:justify-start">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.15 }}
                  className="text-center"
                >
                  <p className="text-2xl md:text-3xl font-display font-bold neon-text">{stat.value}</p>
                  <p className="text-xs font-heading uppercase tracking-wider text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-shrink-0"
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 blur-2xl animate-pulse-glow" />
              <div className="floating relative">
                <div className="w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden neon-border p-1">
                  <img
                    src={profileImg}
                    alt="Himanshi Shah"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>
              {/* Orbiting dots */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-primary"
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 8 + i * 2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    top: "50%",
                    left: "50%",
                    transformOrigin: `${80 + i * 25}px 0px`,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="text-muted-foreground" size={28} />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
