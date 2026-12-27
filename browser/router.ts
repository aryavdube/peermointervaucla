import { useSyncExternalStore } from "react";

/** A small stand-in for the Next.js router. Addresses in the app have no base. */
export const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export class RedirectError extends Error {
  constructor(readonly path: string) {
    super(`Redirect to ${path}`);
  }
}
export class NotFoundError extends Error {}
export class ForbiddenError extends Error {}

export function withBase(path: string) {
  const isOwnPath = path.startsWith("/") && !path.startsWith("//");
  const hasBase = path === base || path.startsWith(`${base}/`);
  return isOwnPath && !hasBase ? base + path : path;
}

export function withoutBase(path: string) {
  return path.startsWith(`${base}/`) || path === base
    ? path.slice(base.length) || "/"
    : path;
}

function readAddress() {
  const path = withoutBase(window.location.pathname);
  return (path.replace(/\/+$/, "") || "/") + window.location.search;
}

let address = readAddress();
let render: (address: string) => Promise<void> = async () => {};
const listeners = new Set<() => void>();
const originalReplace = window.history.replaceState.bind(window.history);

export const currentAddress = () => address;

function setAddress(next: string) {
  address = next;
  listeners.forEach((listener) => listener());
}

// The guide keeps the step in the address with replaceState.
window.history.replaceState = (state, unused, url) => {
  originalReplace(state, unused, typeof url === "string" ? withBase(url) : url);
  setAddress(readAddress());
};

export function startRouter(draw: typeof render) {
  render = draw;
  window.history.replaceState(null, "", address + window.location.hash);
  window.addEventListener("popstate", () => {
    if (readAddress() === address) return;
    setAddress(readAddress());
    void render(address);
  });
  return render(address);
}

type Options = { replace?: boolean; scroll?: boolean };

export async function navigate(path: string, options: Options = {}) {
  const url = new URL(withBase(path), window.location.href);
  if (url.origin !== window.location.origin) {
    window.location.assign(url);
    return;
  }
  if (options.replace) originalReplace(null, "", url);
  else window.history.pushState(null, "", url);
  setAddress(readAddress());
  await render(address);
  if (options.scroll === false) return;
  const target = url.hash && document.getElementById(url.hash.slice(1));
  if (target) target.scrollIntoView();
  else window.scrollTo({ top: 0 });
}

export const refresh = () => render(address);

export function useAddress() {
  return useSyncExternalStore((listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, currentAddress);
}
