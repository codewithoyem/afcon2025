import { Team } from "@shared/schema";
import { motion } from "framer-motion";

interface TeamCardProps {
  team: Team;
}

export function TeamCard({ team }: TeamCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="group relative h-48 bg-card/60 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden cursor-pointer"
    >
      {/* Decorative Gradient Background based on team color */}
      <div 
        className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br from-transparent to-current"
        style={{ color: team.accentColor }}
      />
      
      {/* Content */}
      <div className="relative h-full p-6 flex flex-col justify-between z-10">
        <div className="flex justify-between items-start">
          <div className="w-16 h-16 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-4xl shadow-inner border border-white/10">
            {team.flag}
          </div>
          <span className="font-mono text-xs text-white/40 border border-white/10 px-2 py-1 rounded">
            GRP {team.group}
          </span>
        </div>

        <div>
          <h3 className="font-display font-bold text-2xl text-white mb-1 group-hover:text-glow transition-all">
            {team.name}
          </h3>
          <p className="text-sm font-mono text-muted-foreground tracking-widest">{team.code}</p>
        </div>
      </div>

      {/* Tech Border Glow */}
      <div 
        className="absolute inset-0 border-2 border-transparent group-hover:border-current opacity-0 group-hover:opacity-50 rounded-2xl transition-all duration-300"
        style={{ color: team.accentColor }}
      />
    </motion.div>
  );
}
