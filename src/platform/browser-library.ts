import { extensionOf, fileNameFromPath, fileTypeFromPath, isOpenablePath } from "@shared/core";
import { pickWithFileInput } from "./pick-with-file-input";
import { t } from "./platform.i18n";

/**
 * The browser build's files, in IndexedDB: the bytes of each file under its path, plus the app's
 * own records (the recent files list, preview pictures) under their keys. Paths are made up
 * (`browser/<name>.<ext>`): the browser can't keep reaching a file on disk, so it keeps a copy,
 * as Android does.
 */
const DB_NAME = "cloudy-canvas";
const STORE = "files";
const FOLDER = "browser/";
/** What can't be in a file's name. */
const UNSAFE_NAME = /[/\\:*?"<>|]/g;

let opening: Promise<IDBDatabase> | null = null;

function database(): Promise<IDBDatabase> {
  opening ??= new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("IndexedDB failed to open."));
  });
  return opening;
}

async function run<T>(
  mode: IDBTransactionMode,
  act: (store: IDBObjectStore) => IDBRequest,
): Promise<T> {
  const db = await database();
  return new Promise((resolve, reject) => {
    const request = act(db.transaction(STORE, mode).objectStore(STORE));
    request.onsuccess = () => resolve(request.result as T);
    request.onerror = () => reject(request.error ?? new Error("IndexedDB request failed."));
  });
}

export const browserLibrary = {
  get: <T>(key: string) => run<T | undefined>("readonly", (s) => s.get(key)),
  set: (key: string, value: unknown) => run<void>("readwrite", (s) => s.put(value, key)),
  remove: (key: string) => run<void>("readwrite", (s) => s.delete(key)),
  has: async (key: string) => (await run<number>("readonly", (s) => s.count(key))) > 0,
};

/** Whether a path names a file the browser build keeps. */
export function isBrowserPath(path: string): boolean {
  return path.startsWith(FOLDER);
}

/** A free path for `name`: a file already there gets ` (2)`, ` (3)`, … */
export async function browserPath(name: string, extension: string): Promise<string> {
  const base = name.replace(UNSAFE_NAME, "-").trim() || "file";
  for (let copy = 1; ; copy += 1) {
    const path = `${FOLDER}${base}${copy === 1 ? "" : ` (${copy})`}.${extension}`;
    if (!(await browserLibrary.has(path))) return path;
  }
}

/** Asks for a Cloudy Canvas or Figma file and keeps a copy. Returns its path, or `null` when cancelled. */
export async function importBrowserFile(): Promise<string | null> {
  const [file] = await pickWithFileInput({ multiple: false });
  if (!file) return null;
  if (!isOpenablePath(file.name)) throw new Error(t("notOpenable", { name: file.name }));
  // A Figma file only needs to last for its import: it goes aside, keeping its name.
  const path = fileTypeFromPath(file.name)
    ? await browserPath(fileNameFromPath(file.name), extensionOf(file.name))
    : `${FOLDER}.imports/${file.name.replace(UNSAFE_NAME, "-")}`;
  await browserLibrary.set(path, new Uint8Array(await file.arrayBuffer()));
  return path;
}
