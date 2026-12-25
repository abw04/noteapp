import { sessionTable } from "#/db/schema"
import { COOKIE_NAME, SESSION_DURATION } from "./constant"
import {setCookie} from "@tanstack/react-start/server"
import { db } from "#/db/client"


export async function createUserSession(userId:number) {
    const token = crypto.randomUUID()
    const expiresAt = new Date(Date.now() + SESSION_DURATION)

    await db.insert(sessionTable).values({ id:token, userId, expiresAt})

    setCookie(COOKIE_NAME, token, {
        httpOnly: true,
        secure:Bun.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        expires: expiresAt
    })
}