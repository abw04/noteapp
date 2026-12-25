import { createServerFn } from "@tanstack/react-start";
import { LoginSchema, SignupSchema } from "./schema";
import { userTable } from "#/db/schema";
import { db } from "#/db/client";
import { eq } from "drizzle-orm";
import { createUserSession } from "./session";

export const signupServerFn = createServerFn()
  .validator(SignupSchema)
  .handler(async ({ data }) => {
    const [user] = await db
      .select()
      .from(userTable)
      .where(eq(userTable.email, data.email));
    if (user) {
      throw new Error("User Is Registered");
    }

    const hashedPassword = await Bun.password.hash(data.password);

    const [newUser] = await db
      .insert(userTable)
      .values({ name: data.name, email: data.email, password: hashedPassword })
      .returning();

    return { ok: true, message: `User ${newUser.name} registration Success` };
  });

export const loginServerFn = createServerFn()
  .validator(LoginSchema)
  .handler(async ({ data }) => {
    const [user] = await db
      .select()
      .from(userTable)
      .where(eq(userTable.email, data.email));
    if (!user) {
      throw new Error("Invalid Credentials");
    }

    const isPasswordValid = await Bun.password.verify(
        data.password, user.password,
    )
    if (!isPasswordValid) {
        throw new Error ("Invalid Credentials")
    }

    await createUserSession(user.id)

    return {ok:true}
  });
