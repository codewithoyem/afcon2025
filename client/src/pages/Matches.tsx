import { useMatches } from "@/hooks/use-afcon";
import { MatchCard } from "@/components/MatchCard";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { Loader2 } from "lucide-react";

export default function Matches() {
  const { data: matches, isLoading } = useMatches();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  // Group matches by date
  const groupedMatches = matches?.reduce((acc, match) => {
    const date = format(new Date(match.startTime), "EEEE, MMMM do");
    if (!acc[date]) acc[date] = [];
    acc[date].push(match);
    return acc;
  }, {} as Record<string, typeof matches>);

  return (
    <div className="min-h-screen pb-24 pt-24 px-4 max-w-7xl mx-auto">
      <div className="mb-12">
        <motion.h1 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="text-4xl md:text-6xl font-bold font-display uppercase text-white mb-2"
        >
          Match Center
        </motion.h1>
        <p className="text-muted-foreground font-mono">Live scores, fixtures, and results.</p>
      </div>

      <div className="space-y-12">
        {Object.entries(groupedMatches || {}).map(([date, dateMatches], index) => (
          <motion.div 
            key={date}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <h2 className="text-xl font-mono text-primary mb-6 flex items-center gap-4">
              <span className="w-2 h-2 rounded-full bg-primary" />
              {date}
              <span className="h-px flex-1 bg-white/10" />
            </h2>
            
            <div className="grid gap-4 md:gap-6">
              {dateMatches.map(match => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </motion.div>
        ))}

        {!matches?.length && (
          <div className="text-center py-20 text-muted-foreground font-mono border border-dashed border-white/10 rounded-2xl">
            No matches scheduled yet.
          </div>
        )}
      </div>
    </div>
  );
}
