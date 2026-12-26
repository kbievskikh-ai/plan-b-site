// YouTube-ссылки: youtube.com/watch?v=…, youtu.be/…, youtube.com/shorts/… (и embed). Видеофайлы мы не храним.
export interface YtVideo { id: string; short: boolean }

export function parseYouTube(url?: string | null): YtVideo | null {
  if (!url) return null;
  try {
    const u = new URL(url.trim());
    const host = u.hostname.replace(/^(www|m)\./, '');
    let id: string | null = null; let short = false;
    if (host === 'youtu.be') id = u.pathname.split('/')[1] || null;
    else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      if (u.pathname === '/watch') id = u.searchParams.get('v');
      else {
        const m = u.pathname.match(/^\/(shorts|embed)\/([\w-]{11})/);
        if (m) { id = m[2]; short = m[1] === 'shorts'; }
      }
    }
    return id && /^[\w-]{11}$/.test(id) ? { id, short } : null;
  } catch { return null; }
}
