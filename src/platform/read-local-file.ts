import { isTauri } from "@tauri-apps/api/core";
import { readFile } from "@tauri-apps/plugin-fs";

import { browserLibrary, isBrowserPath } from "./browser-library";

/**
 * Reads a file from an absolute path without asking (agents' images, imports). Desktop app only,
 * except for a file the browser build keeps (a Figma file picked to import).
 */
export async function readLocalFile(path: string): Promise<Uint8Array> {
  if (!isTauri()) {
    const data = isBrowserPath(path) ? await browserLibrary.get<Uint8Array>(path) : undefined;
    if (!data) throw new Error("Reading a file from a path needs the desktop app.");
    return data;
  }
  return readFile(path);
}
