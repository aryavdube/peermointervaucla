import "./setup";
import { Component, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/atkinson-hyperlegible-next/wght.css";
import "@fontsource-variable/literata/wght.css";
import "@/app/globals.css";
import Forbidden from "@/app/forbidden";
import NotFound from "@/app/not-found";
import WorkspaceLayout from "@/app/projects/[project]/(workspace)/layout";
import { answer } from "./requests";
import {
  ForbiddenError,
  navigate,
  NotFoundError,
  RedirectError,
  startRouter,
} from "./router";
import { match, pages } from "./routes";
import { prepareData, resetData } from "./shims/shared-copy";

const root = createRoot(document.getElementById("root")!);

class Boundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError = () => ({ failed: true });
  render() {
    return this.state.failed ? <Problem /> : this.props.children;
  }
}

function Problem() {
  return (
    <main id="main" className="page page-narrow stack">
      <h1>This page could not be loaded</h1>
      <p>
        Try reloading first. If that does not help, reset the demo. Resetting
        removes the changes saved in this browser.
      </p>
      <p className="row">
        <button
          className="button button-primary"
          onClick={() => window.location.reload()}
        >
          Reload
        </button>
        <ResetButton />
      </p>
    </main>
  );
}

function ResetButton() {
  return (
    <button
      type="button"
      className="button"
      onClick={() => {
        if (window.confirm("Remove all demo changes saved in this browser?")) {
          void resetData().then(() => window.location.reload());
        }
      }}
    >
      Reset the demo
    </button>
  );
}

function BrowserNote() {
  return (
    <div className="page" style={{ paddingTop: 0 }}>
      <section className="section stack">
        <h2>About this version</h2>
        <p className="muted">
          It runs entirely in your browser. Sessions, edits and uploads are
          saved on this device only, so other people do not see them.
        </p>
        <p>
          <ResetButton />
        </p>
      </section>
    </div>
  );
}

function readQuery(search: string) {
  const query: Record<string, string | string[]> = {};
  for (const [name, value] of new URLSearchParams(search)) {
    const before = query[name];
    query[name] = before === undefined ? value : [before, value].flat();
  }
  return query;
}

async function build(address: string): Promise<[ReactNode, string?]> {
  const [path, search = ""] = address.split("?");
  const route = match(pages, path);
  if (!route) return [<NotFound key="missing" />, "Page not found"];
  const props = {
    params: Promise.resolve(route.params as never),
    searchParams: Promise.resolve(readQuery(search)),
  };
  try {
    const page = await route.module.default(props);
    const { title } = route.module.generateMetadata
      ? await route.module.generateMetadata(props)
      : (route.module.metadata ?? {});
    const keyed = <Boundary key={path}>{page}</Boundary>;
    const tree = route.file.includes("(workspace)")
      ? await WorkspaceLayout({ children: keyed, params: props.params })
      : keyed;
    return [
      <Boundary key={route.file.includes("(workspace)") ? "workspace" : path}>
        {tree}
        {path === "/login" && <BrowserNote />}
      </Boundary>,
      typeof title === "string" ? title : undefined,
    ];
  } catch (error) {
    if (error instanceof NotFoundError) {
      return [<NotFound key="missing" />, "Page not found"];
    }
    if (error instanceof ForbiddenError) {
      return [<div key="forbidden">{await Forbidden()}</div>, "No access"];
    }
    throw error;
  }
}

let latest = 0;

async function draw(address: string) {
  const turn = ++latest;
  await prepareData();
  try {
    const [tree, title] = await build(address);
    if (turn !== latest) return;
    document.title = title
      ? `${title} | Peer Coaching`
      : "Peer Coaching Workspace";
    root.render(tree);
  } catch (error) {
    if (error instanceof RedirectError) {
      await navigate(error.path, { replace: true });
      return;
    }
    console.error(error);
    root.render(<Problem />);
  }
}

// A file address opened directly, for example a handout link in a new tab.
await prepareData();
const file = answer(window.location.pathname + window.location.search);
if (file) {
  const response = await file;
  window.location.replace(URL.createObjectURL(await response.blob()));
} else {
  await startRouter(draw);
}
