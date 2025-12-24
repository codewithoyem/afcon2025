import { motion } from "framer-motion";
import { Code2, Cpu, Database, Layout, Sparkles, Zap } from "lucide-react";

const techStack = [
  {
    name: "React 18",
    description: "Component-based UI architecture",
    icon: Code2,
    color: "text-blue-400",
  },
  {
    name: "Tailwind CSS",
    description: "Utility-first styling system",
    icon: Layout,
    color: "text-cyan-400",
  },
  {
    name: "Framer Motion",
    description: "Production-ready animations",
    icon: Sparkles,
    color: "text-purple-400",
  },
  {
    name: "TanStack Query",
    description: "Async state management",
    icon: Database,
    color: "text-red-400",
  },
  {
    name: "TypeScript",
    description: "Type-safe development",
    icon: Cpu,
    color: "text-blue-600",
  },
  {
    name: "Vite",
    description: "Next generation frontend tooling",
    icon: Zap,
    color: "text-yellow-400",
  },
];

export default function Tech() {
  return (
    <div className="min-h-screen pb-24 pt-24 px-4 max-w-7xl mx-auto">
      <div className="mb-16 text-center max-w-3xl mx-auto">
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl md:text-6xl font-bold font-display uppercase text-white mb-6"
        >
          Built With Code
        </motion.h1>
        <p className="text-muted-foreground font-mono text-lg">
          This project reimagines the football tournament experience through a modern technological lens. 
          Performance, aesthetics, and interactivity combined.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {techStack.map((tech, i) => (
          <motion.div
            key={tech.name}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="group relative bg-card/40 backdrop-blur-md border border-white/10 rounded-xl p-8 hover:bg-card/60 transition-colors"
          >
            <div className={`
              w-12 h-12 rounded-lg bg-black/50 flex items-center justify-center mb-6 
              border border-white/10 group-hover:scale-110 transition-transform duration-300
              ${tech.color}
            `}>
              <tech.icon className="w-6 h-6" />
            </div>
            
            <h3 className="text-xl font-display font-bold text-white mb-2">{tech.name}</h3>
            <p className="text-sm font-mono text-muted-foreground">{tech.description}</p>

            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
          </motion.div>
        ))}
      </div>

      {/* Code Snippet decoration */}
      <div className="mt-20 border border-white/10 rounded-xl bg-black/50 p-6 font-mono text-xs md:text-sm text-muted-foreground overflow-hidden relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-20" />
        <pre>
{`function afconExperience() {
  const passion = "Limitless";
  const tech = "Cutting Edge";
  
  return (
    <Experience>
      <Passion level={passion} />
      <TechStack type={tech} />
      <Vibe check="passed" />
    </Experience>
  );
}`}
        </pre>
      </div>
    </div>
  );
}
