import { mkdirSync, renameSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { dirname } from "node:path";

import { MortgageConditionStore, type StoreSnapshot } from "./store";

/**
 * Local pilot store. It is not PostgreSQL and not a production migration.
 * The catalogue tables of phase one stay absent. A later repository can
 * read the same snapshot shape.
 */
export class FileMortgageStore {
  constructor(private readonly filePath: string) {}

  load(): MortgageConditionStore {
    if (!existsSync(this.filePath)) return new MortgageConditionStore();
    const parsed = JSON.parse(readFileSync(this.filePath, "utf8")) as StoreSnapshot;
    return MortgageConditionStore.fromSnapshot(parsed);
  }

  save(store: MortgageConditionStore): void {
    mkdirSync(dirname(this.filePath), { recursive: true });
    const temporary = `${this.filePath}.${process.pid}.tmp`;
    writeFileSync(temporary, JSON.stringify(store.toSnapshot()), "utf8");
    renameSync(temporary, this.filePath);
  }
}
