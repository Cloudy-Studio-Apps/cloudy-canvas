import {
  CURRENT_FORMAT_VERSION,
  fileTypeFromPath,
  type FileInfo,
  type FileMeta,
  type FileType,
} from "@shared/core";

// Helpers for the recent files index, shared by every platform's storage.

/**
 * The index entry for a file just written, keeping when it was first recorded. Its title and
 * description come from `meta`, or are kept from `previous` when the save didn't say.
 */
export function fileEntry(
  id: string,
  name: string,
  type: FileType,
  path: string,
  previous: FileInfo | undefined,
  meta: FileMeta | undefined,
): FileInfo {
  const now = new Date().toISOString();
  const { title, description, projectId } = meta ?? previous ?? {};
  return {
    ...(title && { title }),
    ...(description && { description }),
    ...(projectId && { projectId }),
    id,
    name,
    type,
    path,
    createdAt: previous?.createdAt ?? now,
    updatedAt: now,
    formatVersion: CURRENT_FORMAT_VERSION,
  };
}

/** A path's file type; throws for a path that isn't a Cloudy Canvas file. */
export function requireFileType(path: string): FileType {
  const type = fileTypeFromPath(path);
  if (!type) throw new Error(`Not a Cloudy Canvas file: ${path}`);
  return type;
}

/** Keeps the first (newest) entry for each id and each path. */
export function uniqueFiles(files: FileInfo[]): FileInfo[] {
  const ids = new Set<string>();
  const paths = new Set<string>();
  return files.filter((file) => {
    if (ids.has(file.id) || paths.has(file.path)) return false;
    ids.add(file.id);
    paths.add(file.path);
    return true;
  });
}
