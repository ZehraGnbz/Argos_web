// Tells IndexNow search engines (Bing, Yandex and others; not Google) which URLs exist after a production build.
// Runs as `postbuild`. Does nothing outside Vercel production builds, and never fails the build.
import { readFileSync, existsSync } from 'node:fs';

const KEY = '6db86484d8c66ff8762d5d82088c62be'; // must match public/<KEY>.txt
const HOST = 'argos-eo.com';

if (process.env.VERCEL_ENV !== 'production') {
    console.log('[indexnow] skipped (not a Vercel production build)');
    process.exit(0);
}

try {
    // The sitemap Next.js rendered at build time lists every public URL.
    const sitemapFile = '.next/server/app/sitemap.xml.body';
    if (!existsSync(sitemapFile)) throw new Error(`${sitemapFile} not found`);
    const urlList = [...readFileSync(sitemapFile, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

    const res = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
        signal: AbortSignal.timeout(15000),
    });
    console.log(`[indexnow] submitted ${urlList.length} URLs: HTTP ${res.status}`);
} catch (error) {
    console.log(`[indexnow] not submitted: ${error.message}`);
}
