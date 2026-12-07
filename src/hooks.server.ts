import { auth } from "#lib/auth.server.js";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/env";
import { redirect } from "@sveltejs/kit";

// protected pages need to be logged in
const protectedRoutes = ["/todos", "/done", "/todo"];

export async function handle({ event, resolve }) {
    const session = await auth.api.getSession({
        headers: event.request.headers,
    });

    if (session) {
        event.locals.user = session.user;
        event.locals.session = session.session;
    }

    let isProtectedRoute = false;
    for (const route of protectedRoutes) {
        if (event.url.pathname.startsWith(route)) {
            isProtectedRoute = true;
        }
    }

    if (isProtectedRoute && !session) {
        redirect(302, "/"); // throw to splash page if not logged in
    }

    if (event.url.pathname === "/" && session) {
        redirect(302, "/todos"); // throw to todos if logged in
    }

    return svelteKitHandler({ event, resolve, auth, building });
}