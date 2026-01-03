import { protectedProcedure, router } from "../_core/trpc";
import { z } from "zod";
import { storagePut } from "../storage";
import { TRPCError } from "@trpc/server";
import { nanoid } from "nanoid";

export const uploadRouter = router({
  image: protectedProcedure
    .input(z.object({
      file: z.string(), // base64 encoded file
      filename: z.string(),
      mimeType: z.string(),
    }))
    .mutation(async ({ input, ctx }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Only admins can upload images" });
      }

      try {
        // Validate file size (max 5MB)
        const buffer = Buffer.from(input.file, "base64");
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (buffer.length > maxSize) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "File size exceeds 5MB limit" });
        }

        // Validate mime type
        const allowedMimes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
        if (!allowedMimes.includes(input.mimeType)) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid file type" });
        }

        // Generate unique filename
        const ext = input.filename.split(".").pop() || "jpg";
        const uniqueFilename = `pieces/${ctx.user.id}/${nanoid()}.${ext}`;

        // Upload to S3
        const { url } = await storagePut(uniqueFilename, buffer, input.mimeType);

        return { url, key: uniqueFilename };
      } catch (error) {
        console.error("[Upload] Error uploading file:", error);
        if (error instanceof TRPCError) throw error;
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to upload file" });
      }
    }),
});
