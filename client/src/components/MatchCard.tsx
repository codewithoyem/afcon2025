import { Team, Match } from "@shared/schema";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

interface MatchCardProps {
  match: Match & { homeTeam: Team; awayTeam: Team };
  compact?: boolean;
}

export function MatchCard({ match, compact = false }: MatchCardProps) {
  const isLive = match.status === "live";
  
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={`
        relative overflow-hidden bg-card/40 backdrop-blur-md border border-white/5 rounded-xl
        hover:border-primary/50 transition-colors duration-300 group
        ${compact ? 'p-4' : 'p-6 md:p-8'}
      `}
    >
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -z-10 group-hover:bg-primary/10 transition-colors" />

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          {isLive ? (
            <span className="flex items-center gap-2 px-2 py-1 rounded bg-red-500/20 text-red-500 text-[10px] font-bold uppercase tracking-wider border border-red-500/20 animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              Live
            </span>
          ) : (
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
              {format(new Date(match.startTime), "MMM d • HH:mm")}
            </span>
          )}
        </div>
        
        {match.isHot && !compact && (
          <div className="flex items-center gap-1 text-secondary text-xs font-bold uppercase tracking-widest">
            <Trophy className="w-3 h-3" />
            Featured
          </div>
        )}
      </div>

      {/* Teams Grid */}
      <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-center">
        {/* Home Team */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/5 flex items-center justify-center text-2xl shadow-lg border border-white/10 group-hover:border-white/30 transition-colors">
            {match.homeTeam.flag}
          </div>
          <div>
            <h3 className="font-display font-bold text-lg md:text-xl">{match.homeTeam.code}</h3>
            {!compact && <p className="text-xs text-muted-foreground hidden md:block">{match.homeTeam.name}</p>}
          </div>
        </div>

        {/* Score / VS */}
        <div className="flex flex-col items-center gap-1">
          {match.status === "upcoming" ? (
            <span className="text-2xl font-display font-bold text-muted-foreground opacity-30">VS</span>
          ) : (
            <div className="flex items-center gap-3 px-4 py-2 bg-black/40 rounded-lg border border-white/5">
              <span className={`text-2xl md:text-3xl font-mono font-bold ${isLive ? 'text-primary' : 'text-white'}`}>
                {match.homeScore}
              </span>
              <span className="text-white/20">:</span>
              <span className={`text-2xl md:text-3xl font-mono font-bold ${isLive ? 'text-primary' : 'text-white'}`}>
                {match.awayScore}
              </span>
            </div>
          )}
          {isLive && (
            <span className="text-[10px] text-primary animate-pulse font-mono mt-1">
              45+2'
            </span>
          )}
        </div>

        {/* Away Team */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/5 flex items-center justify-center text-2xl shadow-lg border border-white/10 group-hover:border-white/30 transition-colors">
            {match.awayTeam.flag}
          </div>
          <div>
            <h3 className="font-display font-bold text-lg md:text-xl">{match.awayTeam.code}</h3>
            {!compact && <p className="text-xs text-muted-foreground hidden md:block">{match.awayTeam.name}</p>}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
