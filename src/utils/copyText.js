export async function copyText(text, clipboard = globalThis.navigator?.clipboard) {
  if (!text || !clipboard) return false;

  try {
    await clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
