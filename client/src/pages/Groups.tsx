import { useTeams } from "@/hooks/use-afcon";
import { TeamCard } from "@/components/TeamCard";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function Groups() {
  const { data: teams, isLoading } = useTeams();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  // Group teams by Group Letter
  const groupedTeams = teams?.reduce((acc, team) => {
    if (!acc[team.group]) acc[team.group] = [];
    acc[team.group].push(team);
    return acc;
  }, {} as Record<string, typeof teams>);

  // Sort keys to ensure A, B, C order
  const sortedGroups = Object.keys(groupedTeams || {}).sort();

  return (
    <div className="min-h-screen pb-24 pt-24 px-4 max-w-7xl mx-auto">
      <div className="mb-12">
        <motion.h1 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="text-4xl md:text-6xl font-bold font-display uppercase text-white mb-2"
        >
          Groups
        </motion.h1>
        <p className="text-muted-foreground font-mono">The 24 nations competing for glory.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {sortedGroups.map((group, index) => (
          <motion.div 
            key={group}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4">
              <h2 className="text-8xl font-display font-bold text-white/5 absolute -z-10 select-none">
                {group}
              </h2>
              <h2 className="text-3xl font-display font-bold text-white pl-2 border-l-4 border-primary">
                Group {group}
              </h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {groupedTeams![group].map(team => (
                <TeamCard key={team.id} team={team} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
