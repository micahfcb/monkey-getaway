declare const ASSET_VERSION: string;
/** One version for all files of public/, made from their content at build time (vite.config.ts). So files of two builds never mix. */
const VERSION = typeof ASSET_VERSION === "string" ? `?v=${ASSET_VERSION}` : "";
/** The address of a file in public/. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}${VERSION}`;

const wait = (ms: number) => new Promise<void>((done) => { setTimeout(done, ms); });

/** A server that sends nothing for so long, in milliseconds, has lost us. A slow one that still sends is never cut off. */
const SILENT = 20000;

/** One try. The body is read here, because a download can also break off in the middle. */
async function once(url: string): Promise<{ status: number; answer?: Response }> {
  const stop = new AbortController(); let clock = setTimeout(() => stop.abort(), SILENT);
  const heard = () => { clearTimeout(clock); clock = setTimeout(() => stop.abort(), SILENT); };
  try {
    const r = await fetch(url, { signal: stop.signal }), parts: Uint8Array<ArrayBuffer>[] = [];
    if (!r.ok) return { status: r.status };
    heard();
    for (const reader = r.body!.getReader(); ;) { const { done, value } = await reader.read(); if (done) break; parts.push(value); heard(); }
    return { status: r.status, answer: new Response(new Blob(parts), { headers: { "content-type": r.headers.get("content-type") ?? "" } }) };
  } catch { return { status: 0 }; } finally { clearTimeout(clock); }
}

/**
 * Downloads a whole file, and tries again by itself. A tablet at the edge of the Wi-Fi loses single files, and one lost file
 * would leave the loading ring standing for ever. It gives up only when the server says that there is no such file.
 */
export async function get(url: string, pause = 500): Promise<Response> {
  for (let n = 1; ; n++) {
    const { status, answer } = await once(url);
    if (answer) return answer;
    if (status >= 400 && status < 500 && status !== 408 && status !== 429 && n >= 3) throw new Error(`${url} ${status}`);
    await wait(Math.min(pause * 2 ** (n - 1), pause * 10));
  }
}
