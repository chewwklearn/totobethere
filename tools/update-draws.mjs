// Adds new TOTO draws to data/draws.json from Singapore Pools' public results pages.
// Run with Node 18+:  node tools/update-draws.mjs data/draws.json
// It looks up the latest draw number, then fetches each missing draw's results page, one at a time.
// Keeps the newest KEEP draws.
import { readFileSync, writeFileSync } from 'node:fs';

const KEEP = 1200;
const UA = 'totobethere-data-refresh (github.com/chewwklearn/totobethere)';
const LIST = 'https://www.singaporepools.com.sg/DataFileArchive/Lottery/Output/toto_result_draw_list_en.html';
const DRAW = d => `https://www.singaporepools.com.sg/en/product/sr/Pages/toto_results.aspx?sppl=${Buffer.from('DrawNumber=' + d).toString('base64')}`;
const MONTHS = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function get(url) {
  for (let i = 0; i < 3; i++) {
    try { const r = await fetch(url, { headers: { 'User-Agent': UA } }); if (r.ok) return await r.text(); } catch (e) {}
    await sleep(3000 * (i + 1));
  }
  throw new Error('could not load ' + url);
}
// "Mon, 14 Dec 2026" -> "2026-12-14"
function isoDate(s) {
  const m = s.match(/(\d{1,2}) (\w{3}) (\d{4})/);
  return m ? `${m[3]}-${String(MONTHS[m[2]]).padStart(2, '0')}-${m[1].padStart(2, '0')}` : null;
}
export function parseDraw(html, d) {
  const n = [...html.matchAll(/class='win[1-6]'>(\d+)/g)].map(m => +m[1]);
  const a = html.match(/additional'>(\d+)/), t = html.match(/class='drawDate'>([^<]+)/);
  if (n.length !== 6 || !a || !t) return null;
  return { d, t: isoDate(t[1]), n: n.sort((x, y) => x - y), a: +a[1] };
}

async function main(file) {
  const data = JSON.parse(readFileSync(file, 'utf8'));
  const have = new Set(data.draws.map(x => x.d));
  const list = await get(LIST);
  const latest = Math.max(...[...list.matchAll(/value='(\d+)'/g)].map(m => +m[1]));
  const newest = Math.max(...have);
  console.log(`Latest draw ${latest}; we have up to ${newest}`);
  let added = 0;
  for (let d = newest + 1; d <= latest; d++) {
    if (have.has(d)) continue;
    const draw = parseDraw(await get(DRAW(d)), d);
    if (draw) { data.draws.push(draw); added++; console.log('Added', JSON.stringify(draw)); }
    else console.log(`Draw ${d}: no results on its page (cancelled?)`);
    await sleep(1000);
  }
  if (!added) { console.log('No new draws.'); return; }
  data.draws.sort((x, y) => y.d - x.d);
  data.draws = data.draws.slice(0, KEEP);
  data.generated = new Date().toISOString().slice(0, 10);
  writeFileSync(file, JSON.stringify(data, null, 0).replace(/\},\{/g, '},\n{') + '\n');
  console.log(`Wrote ${data.draws.length} draws`);
}

if (/update-draws\.mjs$/.test(process.argv[1] || '')) main(process.argv[2] || 'data/draws.json').catch(e => { console.error(e.message); process.exit(1); });
