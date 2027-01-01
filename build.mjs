// sites.json을 읽어 index.html을 만듭니다.  실행: node build.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const d = JSON.parse(readFileSync('sites.json', 'utf8'));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const by = Object.fromEntries(d.works.map(w => [w.repo, w]));
const live = w => w.url ? w.url : w.kind ? d.source + w.repo : `${d.links}${w.repo}/`;
const code = w => w.private ? '' : `<a href="${d.source}${w.repo}" aria-label="${esc(w.name)} 소스 코드">소스 코드</a>`;
const img = (r, big) => `img/${r}${big ? '-large' : ''}.webp`;
for (const f of d.featured) if (!by[f.repo]) throw new Error(`featured의 ${f.repo}가 works에 없습니다`);

const day = d => `<time datetime="${d.replaceAll('.', '-')}">${d}</time>`;
const dates = w => `<span>공개 ${day(w.added)}</span><span>업데이트 ${day(w.updated)}</span>`;

const featured = d.featured.map((f, i) => {
  const w = by[f.repo], x = f.extra;
  return `<article class="feat">
<a class="shot" href="${live(w)}" tabindex="-1" aria-hidden="true"><img src="${img(f.repo, 1)}" width="1080" height="720" alt="" ${i ? 'loading="lazy"' : ''}></a>
<div class="say"><h3>${esc(w.name)}</h3><p class="dates">${dates(w)}</p>
<dl><div><dt>개발 배경</dt><dd>${esc(f.story)}</dd></div><div><dt>즐기는 법</dt><dd>${esc(f.play)}</dd></div></dl>
<ul class="keys" aria-label="키워드">${f.keywords.map(t => `<li>#${esc(t)}</li>`).join('')}</ul>
<p class="go"><a class="btn" href="${live(w)}" aria-label="${esc(w.name)} 실행하기">실행하기</a>${x ? `<a href="${x.url || live(by[x.repo])}">${esc(x.name)}</a>` : ''}${code(w)}</p></div>
</article>`; }).join('\n');

const card = w => {
  const pic = existsSync(img(w.repo)) ? `<img src="${img(w.repo)}" width="640" height="427" alt="" loading="lazy">` : `<span class="plate">${esc(w.kind || w.name)}</span>`;
  return `<li class="card" data-k="${esc([w.name, w.text, w.tags, w.repo, w.kind || '', ...(d.featured.find(f => f.repo === w.repo)?.keywords || [])].join(' '))}"><div class="pic">${pic}</div>
<h4><a href="${live(w)}">${esc(w.name)}</a></h4><p>${esc(w.text)}</p>
<p class="meta"><span class="dates">${dates(w)}</span>${w.kind ? '' : code(w)}</p></li>`; };

const list = g => d.works.filter(w => w.group === g.id).sort((a, b) => b.updated.localeCompare(a.updated));
const groups = d.groups.map(g => `<section class="group" id="${g.id}" aria-labelledby="${g.id}-h"><header><h3 id="${g.id}-h">${esc(g.name)}</h3><p>${esc(g.note)}</p></header>
<ul class="cards">${list(g).map(card).join('\n')}</ul></section>`).join('\n');
const chips = `<a class="chip" href="#works" data-g="" aria-current="true">전체 <b>${d.works.length}</b></a>` + d.groups.map(g => `<a class="chip" href="#${g.id}" data-g="${g.id}">${esc(g.name)} <b>${list(g).length}</b></a>`).join('');

const html = readFileSync('template.html', 'utf8')
  .replaceAll('{{site}}', d.site).replaceAll('{{source}}', d.source.replace(/\/$/, '')).replaceAll('{{count}}', d.works.length)
  .replace('{{featured}}', () => featured).replace('{{chips}}', () => chips).replace('{{groups}}', () => groups);
writeFileSync('index.html', html);
console.log(`index.html 생성: 작품 ${d.works.length}개, 대표작 ${d.featured.length}개`);
