import { withoutBase } from "./router";
import { handlers, match } from "./routes";

/** Runs a route handler from app/ in place of a request to a server. */
export function answer(address: string, method = "GET", body?: FormData) {
  const url = new URL(withoutBase(address), window.location.origin);
  const route = match(handlers, withoutBase(url.pathname));
  const handler = route?.module[method as "GET" | "POST"];
  if (!route || !handler) return null;
  const size = [...(body?.values() ?? [])].reduce(
    (total, value) => total + (value instanceof File ? value.size : 0),
    1,
  );
  const request = {
    nextUrl: url,
    headers: new Headers({ "x-content-length": String(size) }),
    formData: async () => body,
  };
  // Browsers do not let code set this header, so it is answered here.
  const readHeader = request.headers.get.bind(request.headers);
  request.headers.get = (name) =>
    readHeader(name === "content-length" ? "x-content-length" : name);
  return handler(request as never, {
    params: Promise.resolve(route.params as never),
  });
}

function ownPath(url: string) {
  const { origin, pathname, search } = new URL(url, window.location.href);
  const path = withoutBase(pathname);
  return origin === window.location.origin && match(handlers, path)
    ? path + search
    : null;
}

const originalFetch = window.fetch.bind(window);
window.fetch = (input, init) => {
  const path = typeof input === "string" ? ownPath(input) : null;
  return (path && answer(path, init?.method)) || originalFetch(input, init);
};

/** The upload field uses XMLHttpRequest to show progress. */
class LocalRequest {
  upload: { onprogress?: (event: { loaded: number; total: number }) => void } =
    {};
  onload?: () => void;
  onerror?: () => void;
  status = 0;
  response: unknown = null;
  responseType = "";
  private method = "";
  private path = "";

  open(method: string, path: string) {
    this.method = method;
    this.path = path;
  }
  async send(body: FormData) {
    try {
      this.upload.onprogress?.({ loaded: 1, total: 1 });
      const response = await answer(this.path, this.method, body)!;
      this.status = response.status;
      this.response = await response.json();
      this.onload?.();
    } catch (error) {
      console.error(error);
      this.onerror?.();
    }
  }
}
window.XMLHttpRequest = LocalRequest as unknown as typeof XMLHttpRequest;

async function openFile(link: HTMLAnchorElement, path: string) {
  const saves = link.hasAttribute("download") || path.includes("/export");
  const tab = saves || !link.target ? null : window.open("", "_blank");
  const response = await answer(path)!;
  const url = URL.createObjectURL(await response.blob());
  const isAttachment = response.headers
    .get("Content-Disposition")
    ?.startsWith("attachment");
  if (response.ok && (saves || isAttachment)) {
    tab?.close();
    const save = document.createElement("a");
    save.href = url;
    save.download =
      /filename="([^"]+)"/.exec(
        response.headers.get("Content-Disposition") ?? "",
      )?.[1] ?? "file";
    save.click();
  } else if (tab) tab.location.href = url;
  else window.location.assign(url);
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

document.addEventListener("click", (event) => {
  if (event.defaultPrevented || !(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>("a[href]");
  const path = link && ownPath(link.href);
  if (!path) return;
  event.preventDefault();
  void openFile(link, path);
});
