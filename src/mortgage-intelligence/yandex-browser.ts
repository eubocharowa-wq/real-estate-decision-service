import { spawn, type ChildProcess } from "node:child_process";

import { isolatedYandexArguments } from "./runner";
import type { IsolatedBrowser } from "./runner";

const YANDEX = "/Applications/Yandex.app/Contents/MacOS/Yandex";

export function createIsolatedYandexBrowser(input: {
  readonly allow: (url: string) => boolean;
  readonly executablePath?: string;
}): IsolatedBrowser {
  let child: ChildProcess | null = null;
  let port = 0;
  return {
    async start(profile) {
      port = profile.cdpPort;
      const args = isolatedYandexArguments({
        userDataDir: profile.userDataDir,
        cdpPort: profile.cdpPort,
      });
      child = spawn(input.executablePath ?? YANDEX, [...args, "about:blank"], {
        detached: true,
        stdio: "ignore",
      });
      await waitForDebugger(profile.cdpPort);
    },
    async open(url) {
      if (!input.allow(url)) {
        return {
          requestedUrl: url,
          finalUrl: url,
          tlsVerified: true,
          text: "",
          error: "url_not_allowed",
        };
      }
      const created = await fetch(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(url)}`, {
        method: "PUT",
      });
      if (!created.ok) {
        return {
          requestedUrl: url,
          finalUrl: url,
          tlsVerified: false,
          text: "",
          error: "browser_navigation_failed",
        };
      }
      const target = (await created.json()) as { id?: string; webSocketDebuggerUrl?: string };
      try {
        const page = await readPage(target.webSocketDebuggerUrl ?? "");
        return {
          requestedUrl: url,
          finalUrl: page.href || url,
          tlsVerified: !page.href.startsWith("chrome-error://"),
          text: page.text,
          error: page.href.startsWith("chrome-error://") ? "source_not_reachable_with_tls" : null,
        };
      } finally {
        if (target.id) {
          await fetch(`http://127.0.0.1:${port}/json/close/${target.id}`).catch(() => undefined);
        }
      }
    },
    async stop() {
      const pid = child?.pid;
      if (pid) {
        try {
          process.kill(-pid, "SIGTERM");
        } catch {
          child?.kill("SIGTERM");
        }
      }
      child = null;
    },
  };
}

async function waitForDebugger(port: number): Promise<void> {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (response.ok) return;
    } catch {
      // The browser is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error("browser_unavailable");
}

async function readPage(wsUrl: string): Promise<{ href: string; text: string }> {
  if (!wsUrl) return { href: "", text: "" };
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map<number, (message: { result?: { result?: { value?: string } } }) => void>();
  const send = (method: string, params: object = {}) =>
    new Promise<{ result?: { result?: { value?: string } } }>((resolve) => {
      const next = ++id;
      pending.set(next, resolve);
      ws.send(JSON.stringify({ id: next, method, params }));
    });
  let loaded = false;
  await new Promise<void>((resolve, reject) => {
    ws.addEventListener("open", () => resolve());
    ws.addEventListener("error", () => reject(new Error("browser_navigation_failed")));
  });
  ws.addEventListener("message", (event) => {
    const message = JSON.parse(String(event.data)) as {
      id?: number;
      method?: string;
      result?: { result?: { value?: string } };
    };
    if (message.method === "Page.loadEventFired") loaded = true;
    if (message.id) pending.get(message.id)?.(message);
  });
  await send("Page.enable");
  await send("Runtime.enable");
  for (let attempt = 0; attempt < 16 && !loaded; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  let href = "";
  let text = "";
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const place = await send("Runtime.evaluate", { expression: "location.href", returnByValue: true });
    const body = await send("Runtime.evaluate", {
      expression: "document.body ? document.body.innerText : ''",
      returnByValue: true,
    });
    href = place.result?.result?.value ?? "";
    text = body.result?.result?.value ?? "";
    if (href.startsWith("chrome-error://") || text.length > 400) break;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  ws.close();
  return { href, text };
}
