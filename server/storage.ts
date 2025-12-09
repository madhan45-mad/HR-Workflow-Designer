import type { WorkflowNode, WorkflowEdge, AutomatedAction } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAutomatedActions(): Promise<AutomatedAction[]>;
}

export class MemStorage implements IStorage {
  private automatedActions: AutomatedAction[];

  constructor() {
    this.automatedActions = [
      { id: "send_email", label: "Send Email", params: ["to", "subject", "body"] },
      { id: "generate_doc", label: "Generate Document", params: ["template", "recipient"] },
      { id: "send_slack", label: "Send Slack Message", params: ["channel", "message"] },
      { id: "update_hris", label: "Update HRIS System", params: ["employeeId", "field", "value"] },
      { id: "schedule_meeting", label: "Schedule Meeting", params: ["attendees", "duration", "topic"] },
      { id: "create_ticket", label: "Create IT Ticket", params: ["type", "priority", "description"] },
    ];
  }

  async getAutomatedActions(): Promise<AutomatedAction[]> {
    return this.automatedActions;
  }
}

export const storage = new MemStorage();
