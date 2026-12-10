import { Orbit, SquareTerminal } from "lucide-react";

import type { AgentClient } from "./agent-clients.types";
import {
  siClaude,
  siClaudecode,
  siCursor,
  siGithubcopilot,
  siGooglegemini,
  siModelcontextprotocol,
  siOpencode,
  siWindsurf,
  siZedindustries,
} from "./brand-icons";
import { t } from "./agent-server.i18n";
import { SERVER_NAME } from "./server-name";

function jsonSnippet(value: unknown): string {
  return JSON.stringify(value, null, 2);
}

/** Claude Desktop speaks only stdio to local servers, so `mcp-remote` bridges it to HTTP. */
const claudeDesktopEntry = (url: string) => ({ command: "npx", args: ["-y", "mcp-remote", url] });

/** The agent apps the connect dialog gives setups for, the most used first. */
export const AGENT_CLIENTS: readonly AgentClient[] = [
  {
    id: "claude-code",
    label: "Claude Code",
    match: /claude[- ]?code/i,
    refreshesTools: true,
    icon: siClaudecode,
    snippetLabel: t("clients.terminalCommand"),
    where: t("clients.runTerminal"),
    snippet: (url) => `claude mcp add --transport http --scope user ${SERVER_NAME} ${url}`,
    folderSnippet: (url) => `claude mcp add --transport http ${SERVER_NAME} ${url}`,
    // The user-scope servers `claude mcp add --scope user` writes.
    configFile: {
      base: "home",
      path: [".claude.json"],
      entry: (url) => ({ type: "http", url }),
      done: t("clients.claudeCodeDone"),
    },
  },
  {
    id: "codex",
    label: "Codex",
    match: /codex/i,
    icon: SquareTerminal,
    snippetLabel: "config.toml",
    where: t("clients.codex"),
    snippet: (url) => `[mcp_servers.${SERVER_NAME}]\nurl = "${url}"`,
  },
  {
    id: "cursor",
    label: "Cursor",
    match: /cursor/i,
    icon: siCursor,
    snippetLabel: "mcp.json",
    where: t("clients.cursor"),
    snippet: (url) => jsonSnippet({ mcpServers: { [SERVER_NAME]: { url } } }),
    installLink: (url) =>
      `cursor://anysphere.cursor-deeplink/mcp/install?name=${SERVER_NAME}&config=${encodeURIComponent(btoa(JSON.stringify({ url })))}`,
  },
  {
    id: "vscode",
    label: "VS Code",
    match: /visual studio code|vscode|copilot/i,
    icon: siGithubcopilot,
    snippetLabel: "mcp.json",
    where: t("clients.vscode"),
    snippet: (url) => jsonSnippet({ servers: { [SERVER_NAME]: { type: "http", url } } }),
    installLink: (url) =>
      `vscode:mcp/install?${encodeURIComponent(JSON.stringify({ name: SERVER_NAME, type: "http", url }))}`,
  },
  {
    id: "antigravity",
    label: "Antigravity",
    match: /antigravity/i,
    icon: Orbit,
    snippetLabel: "mcp_config.json",
    where: t("clients.antigravity"),
    snippet: (url) => jsonSnippet({ mcpServers: { [SERVER_NAME]: { serverUrl: url } } }),
  },
  {
    id: "gemini",
    label: "Gemini CLI",
    match: /gemini/i,
    icon: siGooglegemini,
    snippetLabel: t("clients.terminalCommand"),
    where: t("clients.runTerminal"),
    snippet: (url) => `gemini mcp add --transport http --scope user ${SERVER_NAME} ${url}`,
    folderSnippet: (url) => `gemini mcp add --transport http ${SERVER_NAME} ${url}`,
  },
  {
    id: "claude-desktop",
    label: "Claude Desktop",
    match: /claude[- ]?(ai|desktop)|mcp-remote/i,
    icon: siClaude,
    snippetLabel: "claude_desktop_config.json",
    where: t("clients.claudeDesktop"),
    snippet: (url) => jsonSnippet({ mcpServers: { [SERVER_NAME]: claudeDesktopEntry(url) } }),
    configFile: {
      base: "config",
      path: ["Claude", "claude_desktop_config.json"],
      entry: claudeDesktopEntry,
      done: t("clients.claudeDesktopDone"),
    },
  },
  {
    id: "windsurf",
    label: "Windsurf",
    match: /windsurf|codeium/i,
    icon: siWindsurf,
    snippetLabel: "mcp_config.json",
    where: t("clients.windsurf"),
    snippet: (url) => jsonSnippet({ mcpServers: { [SERVER_NAME]: { serverUrl: url } } }),
  },
  {
    id: "zed",
    label: "Zed",
    match: /\bzed\b/i,
    icon: siZedindustries,
    more: true,
    snippetLabel: "settings.json",
    where: t("clients.zed"),
    snippet: (url) => jsonSnippet({ context_servers: { [SERVER_NAME]: { url } } }),
  },
  {
    id: "opencode",
    label: "opencode",
    match: /opencode/i,
    icon: siOpencode,
    more: true,
    snippetLabel: "opencode.json",
    where: t("clients.opencode"),
    snippet: (url) => jsonSnippet({ mcp: { [SERVER_NAME]: { type: "remote", url } } }),
  },
];

/** The default setup: the usual `mcpServers` entry most other agents read. */
export const GENERIC_AGENT_CLIENT: AgentClient = {
  id: "other",
  label: t("clients.other"),
  icon: siModelcontextprotocol,
  snippetLabel: t("clients.jsonConfig"),
  where: t("clients.generic"),
  snippet: (url) => jsonSnippet({ mcpServers: { [SERVER_NAME]: { type: "http", url } } }),
};
