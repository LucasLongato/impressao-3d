import { describe, expect, it, beforeEach, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAdminContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "admin-user",
    email: "admin@example.com",
    name: "Admin User",
    loginMethod: "manus",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

function createUserContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 2,
    openId: "regular-user",
    email: "user@example.com",
    name: "Regular User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("pieces router", () => {
  describe("pieces.list", () => {
    it("should return list of pieces (public access)", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.pieces.list();

      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("pieces.featured", () => {
    it("should return featured pieces (public access)", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.pieces.featured();

      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("pieces.create", () => {
    it("should allow admin to create piece", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.pieces.create({
        name: "Test Piece",
        description: "A test piece",
        material: "PLA",
        usage: "Decoration",
        size: "10x10x10cm",
        imageUrl: "https://example.com/image.jpg",
        featured: false,
      });

      expect(result).toBeDefined();
    });

    it("should deny regular user from creating piece", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.pieces.create({
          name: "Test Piece",
          description: "A test piece",
          material: "PLA",
          usage: "Decoration",
          size: "10x10x10cm",
          imageUrl: "https://example.com/image.jpg",
          featured: false,
        });
        expect.fail("Should have thrown error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });

    it("should validate required fields", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.pieces.create({
          name: "",
          description: "",
          imageUrl: "https://example.com/image.jpg",
        });
        expect.fail("Should have thrown error");
      } catch (error: any) {
        expect(error.code).toBe("BAD_REQUEST");
      }
    });
  });

  describe("pieces.update", () => {
    it("should allow admin to update piece", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.pieces.update({
        id: 1,
        name: "Updated Piece",
        description: "Updated description",
      });

      expect(result).toBeDefined();
    });

    it("should deny regular user from updating piece", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.pieces.update({
          id: 1,
          name: "Updated Piece",
        });
        expect.fail("Should have thrown error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });
  });

  describe("pieces.delete", () => {
    it("should allow admin to delete piece", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.pieces.delete({ id: 1 });

      expect(result).toBeDefined();
    });

    it("should deny regular user from deleting piece", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.pieces.delete({ id: 1 });
        expect.fail("Should have thrown error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });
  });
});
