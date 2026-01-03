import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getAllPieces, getFeaturedPieces, createPiece, updatePiece, deletePiece } from "./db";
import { TRPCError } from "@trpc/server";
import { uploadRouter } from "./routers/upload";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  upload: uploadRouter,

  pieces: router({
    list: publicProcedure.query(async () => {
      return getAllPieces();
    }),
    featured: publicProcedure.query(async () => {
      return getFeaturedPieces();
    }),
    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        description: z.string().min(1),
        material: z.string().optional(),
        usage: z.string().optional(),
        size: z.string().optional(),
        imageUrl: z.string().url(),
        featured: z.boolean().default(false),
      }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new TRPCError({ code: "FORBIDDEN", message: "Only admins can create pieces" });
        }
        return createPiece(input);
      }),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().min(1).optional(),
        description: z.string().min(1).optional(),
        material: z.string().optional(),
        usage: z.string().optional(),
        size: z.string().optional(),
        imageUrl: z.string().url().optional(),
        featured: z.boolean().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new TRPCError({ code: "FORBIDDEN", message: "Only admins can update pieces" });
        }
        const { id, ...data } = input;
        return updatePiece(id, data);
      }),
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new TRPCError({ code: "FORBIDDEN", message: "Only admins can delete pieces" });
        }
        return deletePiece(input.id);
      }),
  }),
});

export type AppRouter = typeof appRouter;
