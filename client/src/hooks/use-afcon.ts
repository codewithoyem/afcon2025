import { useQuery } from "@tanstack/react-query";
import { api, type MatchResponse, type TeamResponse } from "@shared/routes";

// Teams
export function useTeams() {
  return useQuery({
    queryKey: [api.teams.list.path],
    queryFn: async () => {
      const res = await fetch(api.teams.list.path);
      if (!res.ok) throw new Error("Failed to fetch teams");
      // Use the Zod schema from routes to parse
      return api.teams.list.responses[200].parse(await res.json());
    },
  });
}

// Matches
export function useMatches() {
  return useQuery({
    queryKey: [api.matches.list.path],
    queryFn: async () => {
      const res = await fetch(api.matches.list.path);
      if (!res.ok) throw new Error("Failed to fetch matches");
      // Use the Zod schema from routes to parse
      return api.matches.list.responses[200].parse(await res.json());
    },
    // Refresh live scores every 30 seconds
    refetchInterval: 30000, 
  });
}

// Derived hook for featured match
export function useFeaturedMatch() {
  const { data: matches, ...rest } = useMatches();
  const featured = matches?.find(m => m.isHot) || matches?.[0];
  return { data: featured, ...rest };
}
