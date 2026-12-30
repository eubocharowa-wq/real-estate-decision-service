import { createHash } from "node:crypto";
import {
  closeSync,
  copyFileSync,
  existsSync,
  fsyncSync,
  mkdirSync,
  openSync,
  readFileSync,
  readdirSync,
  renameSync,
  statSync,
  unlinkSync,
  writeSync,
} from "node:fs";
import { basename, dirname, join } from "node:path";

import { MortgageConditionStore, type StoreSnapshot } from "./store";

/**
 * Local pilot store. It is not PostgreSQL and not a production migration.
 * The catalogue tables of phase one stay absent. A later repository can
 * read the same snapshot shape.
 *
 * One writer at a time. A second process that loaded an older copy cannot
 * overwrite a newer file. The previous file is copied before replacement.
 */

const FORMAT = "mortgage-intelligence-store-v1";
const MISSING = "missing";

export class MortgageStoreError extends Error {
  constructor(
    readonly code:
      | "store_not_loaded"
      | "store_conflict"
      | "store_lock_timeout"
      | "integrity_failed"
      | "backup_missing",
    message: string,
  ) {
    super(message);
    this.name = "MortgageStoreError";
  }
}

type Envelope = {
  readonly format: typeof FORMAT;
  readonly sha256: string;
  readonly snapshot: StoreSnapshot;
};

export class FileMortgageStore {
  private baseDigest: string | null = null;
  private readonly lockTimeoutMs: number;
  private readonly backupLimit: number;

  constructor(
    private readonly filePath: string,
    options?: { readonly lockTimeoutMs?: number; readonly backupLimit?: number },
  ) {
    this.lockTimeoutMs = options?.lockTimeoutMs ?? 2_000;
    this.backupLimit = options?.backupLimit ?? 5;
  }

  load(): MortgageConditionStore {
    if (!existsSync(this.filePath)) {
      this.baseDigest = MISSING;
      return new MortgageConditionStore();
    }
    const read = this.readEnvelope(readFileSync(this.filePath, "utf8"));
    this.baseDigest = read.digest;
    return MortgageConditionStore.fromSnapshot(read.snapshot);
  }

  verify():
    | { readonly ok: true; readonly format: "absent" | "legacy" | "v1" }
    | { readonly ok: false; readonly reason: "integrity_failed" } {
    if (!existsSync(this.filePath)) return { ok: true, format: "absent" };
    try {
      const read = this.readEnvelope(readFileSync(this.filePath, "utf8"));
      return { ok: true, format: read.format };
    } catch (error) {
      if (error instanceof MortgageStoreError && error.code === "integrity_failed") {
        return { ok: false, reason: "integrity_failed" };
      }
      throw error;
    }
  }

  save(store: MortgageConditionStore): void {
    if (this.baseDigest === null) {
      throw new MortgageStoreError(
        "store_not_loaded",
        "Load the mortgage store before writing it.",
      );
    }
    this.acquire();
    const temporary = `${this.filePath}.${process.pid}.tmp`;
    try {
      const current = existsSync(this.filePath)
        ? this.readEnvelope(readFileSync(this.filePath, "utf8")).digest
        : MISSING;
      if (current !== this.baseDigest) {
        throw new MortgageStoreError(
          "store_conflict",
          "The mortgage store changed after it was loaded.",
        );
      }
      const snapshot = store.toSnapshot();
      const sha256 = digestOf(snapshot);
      const body = JSON.stringify({ format: FORMAT, sha256, snapshot } satisfies Envelope);
      mkdirSync(dirname(this.filePath), { recursive: true });
      if (existsSync(this.filePath)) this.backupCurrent();
      const fd = openSync(temporary, "w");
      try {
        writeSync(fd, body);
        fsyncSync(fd);
      } finally {
        closeSync(fd);
      }
      renameSync(temporary, this.filePath);
      this.baseDigest = sha256;
    } finally {
      if (existsSync(temporary)) unlinkSync(temporary);
      this.release();
    }
  }

  restoreLatest(): MortgageConditionStore {
    const backups = this.backupFiles();
    if (backups.length === 0) {
      throw new MortgageStoreError("backup_missing", "The mortgage store has no backup.");
    }
    this.acquire();
    try {
      for (const backup of backups) {
        const raw = readFileSync(backup, "utf8");
        try {
          this.readEnvelope(raw);
        } catch (error) {
          if (error instanceof MortgageStoreError && error.code === "integrity_failed") continue;
          throw error;
        }
        mkdirSync(dirname(this.filePath), { recursive: true });
        copyFileSync(backup, this.filePath);
        const restored = this.readEnvelope(readFileSync(this.filePath, "utf8"));
        this.baseDigest = restored.digest;
        return MortgageConditionStore.fromSnapshot(restored.snapshot);
      }
      throw new MortgageStoreError("backup_missing", "No intact mortgage store backup was found.");
    } finally {
      this.release();
    }
  }

  private backupCurrent(): void {
    const directory = this.backupDirectory();
    mkdirSync(directory, { recursive: true });
    copyFileSync(this.filePath, join(directory, `${Date.now()}.json`));
    const files = this.backupFiles();
    for (const stale of files.slice(this.backupLimit)) unlinkSync(stale);
  }

  private backupDirectory(): string {
    return join(dirname(this.filePath), `${basename(this.filePath)}.backups`);
  }

  private backupFiles(): string[] {
    const directory = this.backupDirectory();
    if (!existsSync(directory)) return [];
    return readdirSync(directory)
      .filter((name) => name.endsWith(".json"))
      .map((name) => join(directory, name))
      .sort((left, right) => statSync(right).mtimeMs - statSync(left).mtimeMs);
  }

  private readEnvelope(raw: string): {
    readonly snapshot: StoreSnapshot;
    readonly digest: string;
    readonly format: "legacy" | "v1";
  } {
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw) as unknown;
    } catch {
      throw new MortgageStoreError("integrity_failed", "The mortgage store is not valid JSON.");
    }
    if (typeof parsed !== "object" || parsed === null) {
      throw new MortgageStoreError("integrity_failed", "The mortgage store envelope is empty.");
    }
    if ("format" in parsed) {
      const envelope = parsed as Partial<Envelope>;
      if (envelope.format !== FORMAT || typeof envelope.sha256 !== "string" || !envelope.snapshot) {
        throw new MortgageStoreError("integrity_failed", "The mortgage store envelope is not supported.");
      }
      const digest = digestOf(envelope.snapshot);
      if (digest !== envelope.sha256) {
        throw new MortgageStoreError("integrity_failed", "The mortgage store checksum does not match.");
      }
      return { snapshot: envelope.snapshot, digest, format: "v1" };
    }
    if (!("sequence" in parsed) || !("programs" in parsed)) {
      throw new MortgageStoreError("integrity_failed", "The mortgage store snapshot is incomplete.");
    }
    const snapshot = parsed as StoreSnapshot;
    return { snapshot, digest: digestOf(snapshot), format: "legacy" };
  }

  private acquire(): void {
    const started = Date.now();
    for (;;) {
      try {
        const fd = openSync(this.lockPath(), "wx");
        try {
          writeSync(fd, JSON.stringify({ pid: process.pid, at: Date.now() }));
        } finally {
          closeSync(fd);
        }
        return;
      } catch (error) {
        if (!isErrno(error, "EEXIST")) throw error;
        this.clearStaleLock();
        if (Date.now() - started >= this.lockTimeoutMs) {
          throw new MortgageStoreError(
            "store_lock_timeout",
            "Another writer holds the mortgage store.",
          );
        }
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 20);
      }
    }
  }

  private clearStaleLock(): void {
    try {
      const info = JSON.parse(readFileSync(this.lockPath(), "utf8")) as { pid?: unknown };
      if (typeof info.pid === "number" && !pidAlive(info.pid)) unlinkSync(this.lockPath());
    } catch {
      // An unreadable lock is left in place until it times out.
    }
  }

  private release(): void {
    try {
      const info = JSON.parse(readFileSync(this.lockPath(), "utf8")) as { pid?: unknown };
      if (info.pid === process.pid) unlinkSync(this.lockPath());
    } catch {
      // The lock is already gone.
    }
  }

  private lockPath(): string {
    return `${this.filePath}.lock`;
  }
}

function digestOf(snapshot: StoreSnapshot): string {
  return createHash("sha256").update(JSON.stringify(snapshot)).digest("hex");
}

function pidAlive(pid: number): boolean {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return !isErrno(error, "ESRCH");
  }
}

function isErrno(error: unknown, code: string): boolean {
  return typeof error === "object" && error !== null && "code" in error && error.code === code;
}
