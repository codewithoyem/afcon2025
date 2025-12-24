import { db } from "./db";
import {
  teams, matches,
  type Team, type InsertTeam,
  type Match, type InsertMatch
} from "@shared/schema";
import { eq, asc } from "drizzle-orm";

export interface IStorage {
  getTeams(): Promise<Team[]>;
  createTeam(team: InsertTeam): Promise<Team>;
  getMatches(): Promise<(Match & { homeTeam: Team; awayTeam: Team })[]>;
  createMatch(match: InsertMatch): Promise<Match>;
}

export class DatabaseStorage implements IStorage {
  async getTeams(): Promise<Team[]> {
    return await db.select().from(teams);
  }

  async createTeam(team: InsertTeam): Promise<Team> {
    const [newTeam] = await db.insert(teams).values(team).returning();
    return newTeam;
  }

  async getMatches(): Promise<(Match & { homeTeam: Team; awayTeam: Team })[]> {
    const rows = await db
      .select({
        match: matches,
        homeTeam: teams,
        awayTeam: teams, // We need to join twice for home and away
      })
      .from(matches)
      .leftJoin(teams, eq(matches.homeTeamId, teams.id))
      // This is a simplified join for the MVP. 
      // In a real app with strict foreign keys, we'd alias the table, 
      // but Drizzle's simple select with relations is cleaner. 
      // Let's just fetch all and map manually for simplicity in this specific "Lite" storage 
      // or do a raw query if needed. 
      // Actually, let's just do a simple fetch and let the route handle the join or 
      // use Drizzle's query builder properly with aliases if we had them defined in relations.
      
    // Simpler approach for this specific method without complex alias setup:
    // Fetch matches, then fetch teams, and map them.
    const allMatches = await db.select().from(matches).orderBy(asc(matches.startTime));
    const allTeams = await db.select().from(teams);
    
    return allMatches.map(m => {
      const home = allTeams.find(t => t.id === m.homeTeamId)!;
      const away = allTeams.find(t => t.id === m.awayTeamId)!;
      return { ...m, homeTeam: home, awayTeam: away };
    });
  }

  async createMatch(match: InsertMatch): Promise<Match> {
    const [newMatch] = await db.insert(matches).values(match).returning();
    return newMatch;
  }
}

export const storage = new DatabaseStorage();
