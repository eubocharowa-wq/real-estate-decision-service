import { existsSync, lstatSync, realpathSync } from "node:fs";
import path from "node:path";

const PERSONAL_BROWSER_MARKERS = [
  `${path.sep}Library${path.sep}Application Support${path.sep}Yandex${path.sep}`,
  `${path.sep}Library${path.sep}Application Support${path.sep}Google${path.sep}Chrome${path.sep}`,
  `${path.sep}.openclaw${path.sep}browser${path.sep}openclaw${path.sep}`,
] as const;

export function mortgageCollectorProfileRoot(home: string): string {
  return path.join(home, ".openclaw", "browser", "mortgage-collector", "user-data");
}

/**
 * The dedicated directory must stay the collector profile after symlinks
 * are resolved. A link out of that directory, or into a personal browser
 * profile, is rejected.
 */
export function profilePathIsContained(
  candidate: string,
  dedicatedRoot: string,
): { readonly ok: true; readonly resolved: string } | { readonly ok: false; readonly reason: "profile_path_rejected" } {
  const root = path.resolve(dedicatedRoot);
  const lexical = path.resolve(candidate);
  if (!isInside(root, lexical) || !existsSync(root)) {
    return { ok: false, reason: "profile_path_rejected" };
  }
  if (containsSymlinkWithin(root, root) || containsSymlinkWithin(root, lexical)) {
    return { ok: false, reason: "profile_path_rejected" };
  }
  let resolvedRoot: string;
  try {
    resolvedRoot = realpathSync(root);
  } catch {
    return { ok: false, reason: "profile_path_rejected" };
  }
  if (hasPersonalMarker(resolvedRoot)) {
    return { ok: false, reason: "profile_path_rejected" };
  }
  if (!existsSync(lexical)) {
    const parent = path.dirname(lexical);
    if (!existsSync(parent)) {
      return { ok: false, reason: "profile_path_rejected" };
    }
    let resolvedParent: string;
    try {
      resolvedParent = realpathSync(parent);
    } catch {
      return { ok: false, reason: "profile_path_rejected" };
    }
    if (!isInside(resolvedRoot, resolvedParent) || hasPersonalMarker(resolvedParent)) {
      return { ok: false, reason: "profile_path_rejected" };
    }
    return { ok: true, resolved: path.join(resolvedParent, path.basename(lexical)) };
  }
  let resolved: string;
  try {
    resolved = realpathSync(lexical);
  } catch {
    return { ok: false, reason: "profile_path_rejected" };
  }
  if (!isInside(resolvedRoot, resolved) || hasPersonalMarker(resolved)) {
    return { ok: false, reason: "profile_path_rejected" };
  }
  return { ok: true, resolved };
}

function containsSymlinkWithin(root: string, target: string): boolean {
  let current = path.resolve(target);
  const stop = path.resolve(root);
  while (isInside(stop, current)) {
    if (existsSync(current) && lstatSync(current).isSymbolicLink()) return true;
    if (current === stop) return false;
    const parent = path.dirname(current);
    if (parent === current) return false;
    current = parent;
  }
  return false;
}

function isInside(root: string, candidate: string): boolean {
  const relative = path.relative(root, candidate);
  return relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative));
}

function hasPersonalMarker(value: string): boolean {
  const padded = value.endsWith(path.sep) ? value : `${value}${path.sep}`;
  return PERSONAL_BROWSER_MARKERS.some((marker) => padded.includes(marker));
}
