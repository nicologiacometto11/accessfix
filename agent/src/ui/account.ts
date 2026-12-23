// Saves the API key from the settings dialog in .env.
import { readFile, writeFile } from "node:fs/promises";

const KEY_LINE = /^\s*(?:export\s+)?ANTHROPIC_API_KEY\s*=/;

/** Returns the .env content with the key set, or removed when the key is empty. The other lines stay as they are. */
export function withApiKey(content: string, apiKey: string): string {
  const lines = content.split(/\r?\n/).filter((line) => !KEY_LINE.test(line));
  while (lines.at(-1) === "") lines.pop();
  if (apiKey) lines.push(`ANTHROPIC_API_KEY=${apiKey}`);
  return lines.length ? `${lines.join("\n")}\n` : "";
}

/** Saves the key and uses it immediately. */
export async function saveApiKey(envFile: string, apiKey: string): Promise<void> {
  // It becomes a line of .env: no spaces, quotes or line breaks.
  if (!/^[\w-]*$/.test(apiKey)) throw new Error("This does not look like an API key.");
  // Only a missing file counts as empty: any other error must not wipe the existing one.
  const current = await readFile(envFile, "utf8").catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return "";
    throw error;
  });
  await writeFile(envFile, withApiKey(current, apiKey), { mode: 0o600 });
  if (apiKey) process.env.ANTHROPIC_API_KEY = apiKey;
  else delete process.env.ANTHROPIC_API_KEY;
}
