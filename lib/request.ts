import { cookies, headers } from "next/headers";
import { forbidden, redirect } from "next/navigation";
import {
  can,
  findAccess,
  findUser,
  signIn,
  signOut,
  type Capability,
  type ProjectAccess,
} from "./access";
import { AccessError, RequestError } from "./errors";
import { changeCopy, refreshCopy } from "./shared-copy";
import type { User } from "./types";

/** Connects the plain functions in lib/ to Next.js requests, cookies and redirects. */
const cookieName = "demo-login";
const cookieLifetimeSeconds = 8 * 60 * 60;

export type FormState = { error?: string; message?: string };

const copyCookieName = "demo-copy";

export async function currentUser(): Promise<User | null> {
  const store = await cookies();
  await refreshCopy(Number(store.get(copyCookieName)?.value) || 0);
  return findUser(store.get(cookieName)?.value);
}

/**
 * Wrap every action that changes data. On a normal server it just runs the
 * work. With a shared copy it also stores the change, and a cookie lets the
 * next request see it even when another server answers.
 */
export function saving<Result>(work: () => Promise<Result>): Promise<Result> {
  return changeCopy(work, async (copy) => {
    (await cookies()).set(copyCookieName, String(copy), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: cookieLifetimeSeconds,
    });
  });
}

export async function requireUser(): Promise<User> {
  const user = await currentUser();
  if (user) return user;
  const path = (await headers()).get("x-request-path") ?? "/projects";
  redirect(`/login?next=${encodeURIComponent(path)}`);
}

/** Use at the top of every project page. Sends a 403 when the role does not fit. */
export async function requireAccess(
  projectSlug: string,
  capability: Capability,
): Promise<ProjectAccess> {
  const user = await requireUser();
  const access = findAccess(user, projectSlug);
  if (!access || !can(access.role, capability)) forbidden();
  return access;
}

/** The same check for route handlers, which answer with a status instead of a page. */
export async function authorizeRequest(
  projectSlug: string,
  capability: Capability,
): Promise<ProjectAccess | Response> {
  const user = await currentUser();
  if (!user) return new Response("Sign in first.", { status: 401 });
  const access = findAccess(user, projectSlug);
  if (!access || !can(access.role, capability)) {
    return new Response("Your role does not allow this.", { status: 403 });
  }
  return access;
}

/** The same check for server actions, which report problems next to the form. */
export async function actionAccess(projectSlug: string) {
  const user = await currentUser();
  if (!user) throw new RequestError("Your sign-in has ended. Sign in again.");
  const access = findAccess(user, projectSlug);
  if (!access) throw new AccessError("You are not a member of this project.");
  return access;
}

export function errorMessage(error: unknown) {
  if (error instanceof AccessError || error instanceof RequestError) {
    return error.message;
  }
  console.error(error);
  return "Something went wrong on the server. Nothing was saved. Try again.";
}

export async function startLogin(userId: number) {
  const store = await cookies();
  const previous = store.get(cookieName)?.value;
  const token = signIn(userId);
  if (previous) signOut(previous);
  const isHttps = (await headers()).get("x-forwarded-proto") === "https";
  store.set(cookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: cookieLifetimeSeconds,
  });
}

export async function endLogin() {
  const store = await cookies();
  const token = store.get(cookieName)?.value;
  if (token) signOut(token);
  store.delete(cookieName);
}
