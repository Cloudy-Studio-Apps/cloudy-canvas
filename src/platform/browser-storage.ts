import {
  CURRENT_FORMAT_VERSION,
  FILE_EXTENSIONS,
  createId,
  fileNameFromPath,
  isFileInfo,
  type FileInfo,
  type FileMeta,
  type FileType,
  type Storage,
} from "@shared/core";
import { browserLibrary } from "./browser-library";
import { fileEntry, requireFileType, uniqueFiles } from "./storage-index";
import type { IndexEdit } from "./tauri-storage.types";

/** Key of the recent files list in the browser library. */
const INDEX_KEY = "recent-files";
const thumbnailKey = (id: string) => `thumbnail:${id}`;

/**
 * The browser build's storage, in IndexedDB (`browser-library.ts`). As on Android, files live in
 * the app, so the list has no limit and leaving it deletes the file; a draft is a file like any
 * other, kept under a path of its own.
 */
export class BrowserStorage implements Storage {
  /** Index edits run one after another, so two edits never read the same old index. */
  private queue: Promise<unknown> = Promise.resolve();

  list(): Promise<FileInfo[]> {
    return this.readIndex();
  }

  async get(id: string): Promise<FileInfo | null> {
    return (await this.readIndex()).find((file) => file.id === id) ?? null;
  }

  async exists(id: string): Promise<boolean> {
    const file = await this.get(id);
    return file !== null && (await browserLibrary.has(file.path));
  }

  register(path: string): Promise<FileInfo> {
    const type = requireFileType(path);
    return this.mutate((files) => {
      const now = new Date().toISOString();
      const file: FileInfo = files.find((f) => f.path === path) ?? {
        id: createId(),
        name: fileNameFromPath(path),
        type,
        path,
        createdAt: now,
        updatedAt: now,
        formatVersion: CURRENT_FORMAT_VERSION,
      };
      return { files: [file, ...files.filter((f) => f.id !== file.id)], result: file };
    });
  }

  relocate(id: string, path: string): Promise<FileInfo> {
    requireFileType(path);
    return this.mutate((files) => {
      const previous = files.find((f) => f.id === id);
      if (!previous) throw new Error(`Unknown file id: ${id}`);
      const file: FileInfo = { ...previous, path, name: fileNameFromPath(path) };
      const rest = files.filter((f) => f.id !== id && f.path !== path);
      return { files: [file, ...rest], result: file };
    });
  }

  setProject(id: string, projectId: string | null): Promise<FileInfo | null> {
    return this.mutate((files) => {
      const previous = files.find((f) => f.id === id);
      if (!previous) return { files, result: null };
      const file: FileInfo = { ...previous };
      if (projectId) file.projectId = projectId;
      else delete file.projectId;
      return { files: files.map((f) => (f.id === id ? file : f)), result: file };
    });
  }

  async forget(id: string): Promise<void> {
    const forgotten = await this.mutate((files) => ({
      files: files.filter((f) => f.id !== id),
      result: files.find((f) => f.id === id),
    }));
    if (forgotten) await browserLibrary.remove(forgotten.path);
    await this.saveThumbnail(id, null);
  }

  /** The list is the only way to the files, so clearing it keeps them, as on Android. */
  async clear(): Promise<void> {}

  async indexLocation(): Promise<string | null> {
    return null;
  }

  async load(id: string): Promise<Uint8Array> {
    const file = await this.get(id);
    const data = file && (await browserLibrary.get<Uint8Array>(file.path));
    if (!data) throw new Error(`File not found: ${id}`);
    return data;
  }

  async save(id: string, path: string, data: Uint8Array, meta?: FileMeta): Promise<FileInfo> {
    const type = requireFileType(path);
    await browserLibrary.set(path, data);
    const { file, draft } = await this.mutate((files) => {
      const previous = files.find((f) => f.id === id);
      const file = fileEntry(id, fileNameFromPath(path), type, path, previous, meta);
      const rest = files.filter((f) => f.id !== id && f.path !== path);
      const draft = previous?.draft && previous.path !== path ? previous.path : null;
      return { files: [file, ...rest], result: { file, draft } };
    });
    // The draft now has a real file, so its autosaved copy goes.
    if (draft) await browserLibrary.remove(draft);
    return file;
  }

  async saveDraft(
    id: string,
    name: string,
    type: FileType,
    data: Uint8Array,
    meta?: FileMeta,
  ): Promise<FileInfo> {
    const path = `drafts/${id}.${FILE_EXTENSIONS[type]}`;
    await browserLibrary.set(path, data);
    return this.mutate((files) => {
      const previous = files.find((f) => f.id === id);
      const file: FileInfo = { ...fileEntry(id, name, type, path, previous, meta), draft: true };
      const rest = files.filter((f) => f.id !== id && f.path !== path);
      return { files: [file, ...rest], result: file };
    });
  }

  async loadThumbnail(id: string): Promise<Uint8Array | null> {
    return (await browserLibrary.get<Uint8Array>(thumbnailKey(id))) ?? null;
  }

  async saveThumbnail(id: string, image: Uint8Array | null): Promise<void> {
    if (image) await browserLibrary.set(thumbnailKey(id), image);
    else await browserLibrary.remove(thumbnailKey(id));
  }

  /** IndexedDB keeps what it's given whole, so the list is never unreadable. */
  takeIndexReset(): boolean {
    return false;
  }

  private mutate<T>(edit: (files: FileInfo[]) => IndexEdit<T>): Promise<T> {
    const run = this.queue.then(async () => {
      const { files, result } = edit(await this.readIndex());
      await browserLibrary.set(INDEX_KEY, files);
      return result;
    });
    this.queue = run.catch(() => undefined);
    return run;
  }

  private async readIndex(): Promise<FileInfo[]> {
    const stored = await browserLibrary.get<unknown>(INDEX_KEY);
    return Array.isArray(stored) ? uniqueFiles(stored.filter(isFileInfo)) : [];
  }
}
