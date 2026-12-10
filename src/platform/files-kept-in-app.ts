import { isTauri } from "@tauri-apps/api/core";

import { isAndroidPlatform } from "@shared/core";

/**
 * Whether the app keeps the user's files itself (Android and the browser build): there's no folder
 * to show, the recent files are the files, and "save as" hands out a copy.
 */
export function filesKeptInApp(): boolean {
  return !isTauri() || isAndroidPlatform();
}
