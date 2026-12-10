import { isTauri } from "@tauri-apps/api/core";
import { ask } from "@tauri-apps/plugin-dialog";

import { tCommon } from "@shared/core";
import { t } from "./platform.i18n";

/** Asks the system whether to delete a file for good. */
export async function confirmDelete(name: string): Promise<boolean> {
  if (!isTauri()) return window.confirm(t("deleteFile.message", { name }));
  return ask(t("deleteFile.message", { name }), {
    title: t("deleteFile.title"),
    kind: "warning",
    okLabel: t("deleteFile.ok"),
    cancelLabel: tCommon("cancel"),
  });
}
