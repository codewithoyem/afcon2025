import { useFeaturedMatch, useMatches } from "@/hooks/use-afcon";
import { CountdownTimer } from "@/components/CountdownTimer";
import { MatchCard } from "@/components/MatchCard";
import { motion } from "framer-motion";
import { Trophy, ArrowRight, Code } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { data: featuredMatch, isLoading } = useFeaturedMatch();
  const { data: matches } = useMatches();

  // Get upcoming matches (next 3)
  const upcomingMatches = matches
    ?.filter(m => new Date(m.startTime) > new Date())
    .slice(0, 3) || [];

  return (
    <div className="min-h-screen pb-24 pt-24 md:pt-32">
      {/* Hero Section */}
      <section className="relative px-4 max-w-7xl mx-auto mb-20">
        <div className="flex flex-col items-center text-center z-10 relative">
          
          {/* Trophy Glow Effect */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8 relative"
          >
            <div className="absolute inset-0 bg-primary blur-[100px] opacity-20 animate-pulse" />
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-full border border-primary/30 bg-black/40 flex items-center justify-center backdrop-blur-xl shadow-[0_0_50px_rgba(34,197,94,0.2)]">
              <Trophy className="w-16 h-16 md:w-24 md:h-24 text-primary drop-shadow-[0_0_15px_rgba(34,197,94,0.8)]" />
            </div>
            {/* Spinning ring */}
            <div className="absolute inset-0 rounded-full border-t border-r border-primary/40 animate-spin duration-[10s] -m-4" />
          </motion.div>

          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl md:text-7xl font-bold font-display uppercase leading-tight mb-4"
          >
            AFCON 2025<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">Built With Code</span>
          </motion.h1>

          <p className="text-muted-foreground font-mono text-sm md:text-base max-w-lg mx-auto mb-8">
            Experience the future of African football. Real-time data, immersive animations, and a tech-first approach to the beautiful game.
          </p>

          <div className="flex gap-4">
            <Link href="/matches">
              <button className="bg-primary text-black font-bold font-mono uppercase px-8 py-3 rounded hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 flex items-center gap-2">
                View Matches <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            <Link href="/tech">
              <button className="bg-transparent border border-white/20 text-white font-bold font-mono uppercase px-8 py-3 rounded hover:bg-white/5 transition-all flex items-center gap-2">
                Tech Stack <Code className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Countdown Section */}
      {featuredMatch && (
        <section className="max-w-4xl mx-auto px-4 mb-24">
          <div className="text-center mb-8">
            <span className="text-primary font-mono text-xs uppercase tracking-[0.3em] mb-2 block">Next Big Match</span>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white">
              {featuredMatch.homeTeam?.name} vs {featuredMatch.awayTeam?.name}
            </h2>
          </div>
          <CountdownTimer targetDate={new Date(featuredMatch.startTime)} />
        </section>
      )}

      {/* Upcoming Matches Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between mb-8 border-b border-white/10 pb-4">
          <h3 className="text-2xl font-display font-bold text-white">Upcoming</h3>
          <Link href="/matches" className="text-sm font-mono text-primary hover:text-primary/80 transition-colors">See all matches →</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="h-64 bg-card/50 rounded-xl animate-pulse" />
            ))
          ) : (
            upcomingMatches.map(match => (
              match.homeTeam && match.awayTeam && <MatchCard key={match.id} match={match as any} />
            ))
          )}
        </div>
      </section>
    </div>
  );
}
