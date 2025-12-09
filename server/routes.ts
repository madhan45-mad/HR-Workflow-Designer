import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { simulateWorkflow } from "./simulation";
import { pushToGitHub } from "./github-push";
import { simulateWorkflowRequestSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/automations", async (_req, res) => {
    try {
      const actions = await storage.getAutomatedActions();
      res.json(actions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch automated actions" });
    }
  });

  app.post("/api/simulate", async (req, res) => {
    try {
      const parsed = simulateWorkflowRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid workflow structure", details: parsed.error });
      }

      const result = simulateWorkflow(parsed.data.nodes, parsed.data.edges);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Simulation failed", message: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  app.post("/api/push-github", async (req, res) => {
    try {
      const { repoName } = req.body || {};
      const result = await pushToGitHub("madhan45-mad", repoName || "hr-workflow-designer");
      res.json(result);
    } catch (error) {
      res.status(500).json({ 
        success: false,
        message: error instanceof Error ? error.message : "Failed to push to GitHub" 
      });
    }
  });

  return httpServer;
}
