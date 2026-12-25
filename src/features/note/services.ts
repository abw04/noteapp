import { createServerFn } from "@tanstack/react-start";
import { GetNotesByIdSchema } from "./schema";
import { db } from "#/db/client";
import { noteTable } from "#/db/schema";
import { eq } from "drizzle-orm";

export const getNotesByUser = createServerFn()
  .validator(GetNotesByIdSchema)
  .handler(async ({ data }) => {
    const notes = await db
      .select()
      .from(noteTable)
      .where(eq(noteTable.userId, data.userId));

    return notes;
  });
