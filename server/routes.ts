import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get(api.teams.list.path, async (_req, res) => {
    const teams = await storage.getTeams();
    res.json(teams);
  });

  app.get(api.matches.list.path, async (_req, res) => {
    const matches = await storage.getMatches();
    res.json(matches);
  });

  return httpServer;
}

// Seed function to populate data if empty
export async function seedData() {
  const existingTeams = await storage.getTeams();
  if (existingTeams.length === 0) {
    console.log("Seeding AFCON data...");
    
    // Create some teams
    const nga = await storage.createTeam({ name: "Nigeria", code: "NGA", group: "A", flag: "🇳🇬", accentColor: "#008751" });
    const civ = await storage.createTeam({ name: "Ivory Coast", code: "CIV", group: "A", flag: "🇨🇮", accentColor: "#F77F00" });
    const sen = await storage.createTeam({ name: "Senegal", code: "SEN", group: "B", flag: "🇸🇳", accentColor: "#00853F" });
    const egy = await storage.createTeam({ name: "Egypt", code: "EGY", group: "B", flag: "🇪🇬", accentColor: "#CE1126" });
    const mar = await storage.createTeam({ name: "Morocco", code: "MAR", group: "C", flag: "🇲🇦", accentColor: "#C1272D" });
    const gha = await storage.createTeam({ name: "Ghana", code: "GHA", group: "C", flag: "🇬🇭", accentColor: "#FCD116" });

    // Create some matches
    const now = new Date();
    
    // Live match (simulated)
    await storage.createMatch({
      homeTeamId: nga.id,
      awayTeamId: civ.id,
      startTime: now,
      status: "live",
      homeScore: 1,
      awayScore: 1,
      isHot: true
    });

    // Upcoming matches
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    await storage.createMatch({
      homeTeamId: sen.id,
      awayTeamId: egy.id,
      startTime: tomorrow,
      status: "upcoming",
      homeScore: 0,
      awayScore: 0,
      isHot: true
    });

    const nextDay = new Date(now);
    nextDay.setDate(nextDay.getDate() + 2);

    await storage.createMatch({
      homeTeamId: mar.id,
      awayTeamId: gha.id,
      startTime: nextDay,
      status: "upcoming",
      homeScore: 0,
      awayScore: 0,
      isHot: false
    });
    
    console.log("Seeding complete!");
  }
}
