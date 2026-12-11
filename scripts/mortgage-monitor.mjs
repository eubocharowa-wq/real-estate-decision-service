import { mkdirSync } from "node:fs";
import { homedir } from "node:os";

import { FileMortgageStore } from "../src/mortgage-intelligence/file-store.ts";
import { collectionTargetAllowed } from "../src/mortgage-intelligence/runner.ts";
import {
  mortgageCollectorProfileRoot,
  pilotTargets,
  publicSnapshot,
  runAutonomousPass,
} from "../src/mortgage-intelligence/index.ts";
import { createIsolatedYandexBrowser } from "../src/mortgage-intelligence/yandex-browser.ts";

const targets = new Set(pilotTargets().map((item) => item.sourceUrl));
const root = mortgageCollectorProfileRoot(homedir());
mkdirSync(root, { recursive: true });
const browser = createIsolatedYandexBrowser({
  allow(url) {
    return targets.has(url) && collectionTargetAllowed(targetBank(url), url).ok;
  },
});
const storeFile = new FileMortgageStore("data/mortgage-intelligence/store.json");
const store = storeFile.load();
const now = moscowNow();
const onlyArg = process.argv.find((arg) => arg.startsWith("--only="));
const pass = await runAutonomousPass({
  browser,
  profile: {
    candidateDir: root,
    dedicatedRoot: root,
    cdpPort: 18811,
    profileName: "mortgage-collector",
  },
  store,
  now,
  only: onlyArg ? onlyArg.slice("--only=".length).split(",") : undefined,
});
storeFile.save(store);
const published = publicSnapshot(
  store,
  pass.banks.map((item) => `${item.bankId}_overview`),
  now,
);
console.log(JSON.stringify({ ...pass, published: published.length }, null, 2));

function targetBank(url) {
  return pilotTargets().find((item) => item.sourceUrl === url)?.bankId ?? "";
}

function moscowNow() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Moscow",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const value = (type) => parts.find((part) => part.type === type)?.value ?? "00";
  return `${value("year")}-${value("month")}-${value("day")}T${value("hour")}:${value("minute")}:${value("second")}+03:00`;
}
