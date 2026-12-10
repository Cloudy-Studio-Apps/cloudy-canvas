import { isTauri } from "@tauri-apps/api/core";

import type { Storage } from "@shared/core";
import { BrowserStorage } from "./browser-storage";
import { TauriStorage } from "./tauri-storage";

/** The app's storage for the current platform. */
export const storage: Storage = isTauri() ? new TauriStorage() : new BrowserStorage();
