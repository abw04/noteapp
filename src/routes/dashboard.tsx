import { db } from "#/db/client";
import { sessionTable, userTable } from "#/db/schema";
import { COOKIE_NAME } from "#/features/auth/constant";
import { getNotesByUser } from "#/features/note/services";
import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { deleteCookie, getCookie } from "@tanstack/react-start/server";
import { eq } from "drizzle-orm";

const getUserSession = createServerFn().handler(async () => {
  const token = getCookie(COOKIE_NAME);
  if (!token) return null;

  const [session] = await db
    .select()
    .from(sessionTable)
    .where(eq(sessionTable.id, token));
  if (!session?.expiresAt || session.expiresAt < new Date()) return null;

  const [user] = await db
    .select()
    .from(userTable)
    .where(eq(userTable.id, session.userId));

  return { id: user.id, name: user.name, email: user.email };
});

const destroySession = createServerFn().handler(() => {
  deleteCookie(COOKIE_NAME);
});

export const Route = createFileRoute("/dashboard")({
  beforeLoad: async () => {
    const user = await getUserSession();
    if (!user) {
      throw redirect({ to: "/login" });
    }
    return user;
  },
  loader: async ({ context }) => {
    const notes = await getNotesByUser({data: {userId:context.id}})
    return {user: context, notes};
  },
  component: RouteComponent,
});

function RouteComponent() {
  const data = Route.useLoaderData();

  const navigate = useNavigate();

  async function logouthandler() {
    await destroySession();
    navigate({ to: "/" });
  }

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Noteapp</h1>
      <p className="mt-4 text-lg">Hello {data.user.name} </p>
      <p className="mt-4 text-lg">Notes </p>
      <div>
        {data.notes.map((note) =>(
            <div key ={note.id}>{note.title}</div>
        ))}
      </div>
      <p className="mt-4 text-lg">Settings </p>
      <p className="mt-4 text-lg">Support </p>
      <button type="button" onClick={logouthandler} className="border">
        Logout
      </button>
    </div>
  );
}
