import type { LucideIcon } from "lucide-react";

import type { AgentConfigFile } from "./agent-config.types";
import type { BrandIcon } from "./brand-icons.types";

/** An app's logo: a brand icon (drawn in its color) or a Lucide icon for apps without one. */
export type AgentClientIcon = BrandIcon | LucideIcon;

/** An agent app (MCP client) and how to point it at the agent server. */
export interface AgentClient {
  id: string;
  /** The app's name, e.g. "Cursor". */
  label: string;
  icon: AgentClientIcon;
  /** Recognizes the app by the name it connects with (MCP `clientInfo`) or its User-Agent. */
  match?: RegExp;
  /**
   * The app re-reads the tool list on `notifications/tools/list_changed` (checked by hand: MCP
   * has no capability saying so), so the server may list it only its tab's product's tools.
   */
  refreshesTools?: boolean;
  /** Listed under "Other AI tools" instead of the main grid. */
  more?: boolean;
  /** What the snippet is, e.g. "Terminal command" or "mcp.json". */
  snippetLabel: string;
  /** Where the snippet goes, shown under it and in the copied toast. */
  where: string;
  /** The setup for the server at `url`: for every folder, when the app tells them apart. */
  snippet(url: string): string;
  /** The setup for the folder it's run in only, when the app has one (the setup offers both). */
  folderSnippet?(url: string): string;
  /** A link that installs the server in the app in one click, when the app has one. */
  installLink?(url: string): string;
  /** The app's config file, which the app adds the server to in one click when the app is installed. */
  configFile?: AgentConfigFile;
}
