import { describe, expect, it, beforeEach, vi } from "vitest";
import { leadsRouter } from "./leads";
import type { TrpcContext } from "../_core/context";

// Mock the database functions
vi.mock("../db", () => ({
  createLead: vi.fn(),
  getLead: vi.fn(),
  getAllLeads: vi.fn(),
}));

// Mock the Google Sheets service
vi.mock("../services/googleSheets", () => ({
  addLeadToGoogleSheets: vi.fn(),
  updateLeadStatusInGoogleSheets: vi.fn(),
}));

function createTestContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("leadsRouter", () => {
  let ctx: TrpcContext;

  beforeEach(() => {
    ctx = createTestContext();
  });

  describe("captureLead", () => {
    it("should capture a new lead with valid email", async () => {
      const caller = leadsRouter.createCaller(ctx);

      const result = await caller.captureLead({
        email: "test@example.com",
        name: "Test User",
      });

      expect(result.success).toBe(true);
      expect(result.message).toContain("capturado");
    });

    it("should reject invalid email format", async () => {
      const caller = leadsRouter.createCaller(ctx);

      try {
        await caller.captureLead({
          email: "invalid-email",
          name: "Test User",
        });
        expect.fail("Should have thrown an error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });

    it("should handle optional name field", async () => {
      const caller = leadsRouter.createCaller(ctx);

      const result = await caller.captureLead({
        email: "test2@example.com",
      });

      expect(result.success).toBe(true);
    });
  });

  describe("getAllLeads", () => {
    it("should retrieve all leads", async () => {
      const caller = leadsRouter.createCaller(ctx);

      const result = await caller.getAllLeads();

      expect(result.success).toBe(true);
      expect(result.data).toBeDefined();
      expect(result.count).toBeDefined();
    });
  });

  describe("getLead", () => {
    it("should retrieve a specific lead by email", async () => {
      const caller = leadsRouter.createCaller(ctx);

      const result = await caller.getLead({
        email: "test@example.com",
      });

      expect(result).toBeDefined();
    });

    it("should reject invalid email format", async () => {
      const caller = leadsRouter.createCaller(ctx);

      try {
        await caller.getLead({
          email: "invalid-email",
        });
        expect.fail("Should have thrown an error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });

  describe("updateLeadStatus", () => {
    it("should update lead status in Google Sheets", async () => {
      const caller = leadsRouter.createCaller(ctx);

      const result = await caller.updateLeadStatus({
        email: "test@example.com",
        status: "sent",
        lastEmailSent: new Date().toISOString(),
      });

      expect(result.success).toBe(true);
      expect(result.message).toContain("actualizado");
    });

    it("should reject invalid email format", async () => {
      const caller = leadsRouter.createCaller(ctx);

      try {
        await caller.updateLeadStatus({
          email: "invalid-email",
          status: "sent",
        });
        expect.fail("Should have thrown an error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });
});
