import z from "zod";

export const GetNotesByIdSchema = z.object({ userId: z.number() });
