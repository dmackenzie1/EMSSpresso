export function parsePromptLine(line: string): string | null {
  try {
    const parsed = JSON.parse(line) as { text?: string };
    return parsed.text?.trim() ?? null;
  } catch {
    return null;
  }
}

export function formatStatTimestamp(timestamp: string): string {
  return timestamp.includes('.') ? timestamp.split('.')[0].replace('Z', '') : timestamp.replace('Z', '');
}
