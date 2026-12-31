import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tools = ['caption-snap','shorts-planner','thumbnail-snap','script-snap','comment-snap','hashtag-snap','summary-snap'];
let passed = 0;
function ok(name, fn) { fn(); passed++; console.log('ok -', name); }
function loadCore(slug) {
  const html = fs.readFileSync(path.join(root, slug, 'index.html'), 'utf8');
  // External dependency / copy / download path checks on the shipped file.
  assert(!/<script[^>]+src=/i.test(html), slug + ': external script');
  assert(!/<link[^>]+href=["']https?:/i.test(html), slug + ': external stylesheet');
  assert(!/\bfetch\s*\(/.test(html), slug + ': fetch call');
  assert(html.includes('navigator.clipboard.writeText'), slug + ': clipboard path');
  assert(html.includes("execCommand('copy')"), slug + ': copy fallback');
  assert(html.includes('new Blob') && html.includes('URL.createObjectURL') && html.includes('a.download'), slug + ': download path');
  // Syntax-check every script block (compile only, UI needs a DOM).
  for (const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)) new vm.Script(m[1]);
  const core = html.match(/<script data-core>([\s\S]*?)<\/script>/)[1];
  const ctx = { URL }; vm.createContext(ctx); vm.runInContext(core, ctx);
  return ctx.ToolCore;
}
const C = Object.fromEntries(tools.map(s => [s, loadCore(s)]));
const noPII = (s) => !/@|010[- ]?\d{4}|https?:\/\/example/.test(s);

// caption-snap
ok('caption ko normal', () => { const r = C['caption-snap'].run({script:'안녕하세요. 오늘은 리스본 노을을 봅니다! 정말 아름답습니다.',duration:30,maxChars:18}); assert(r.cues.length>=3); assert(r.srt.includes('-->')); assert(r.vtt.startsWith('WEBVTT')); assert(Math.abs(r.cues.at(-1).end-30)<1e-9); });
ok('caption en decimal/abbrev', () => { const r = C['caption-snap'].run({script:'Dr. Kim paid 2.5 dollars. It was worth it.',duration:10,maxChars:20}); assert(r.text.includes('2.5')); });
ok('caption empty rejected', () => assert.throws(() => C['caption-snap'].run({script:'   ',duration:30,maxChars:18})));
ok('caption bad duration/maxChars rejected', () => { assert.throws(() => C['caption-snap'].run({script:'안녕 세상',duration:0,maxChars:18})); assert.throws(() => C['caption-snap'].run({script:'안녕 세상',duration:30,maxChars:5})); assert.throws(() => C['caption-snap'].run({script:'안녕 세상',duration:30,maxChars:41})); });
ok('caption PII stripped', () => { const r = C['caption-snap'].run({script:'문의는 test@example.com 또는 010-1234-5678 로 주세요. 감사합니다.',duration:10,maxChars:20}); assert(noPII(r.text)); assert(r.warnings.length>=1); });

// shorts-planner
ok('shorts normal + signals', () => { const r = C['shorts-planner'].run({url:'https://www.youtube.com/watch?v=dQw4w9WgXcQ',topic:'리스본 드라이브',duration:600,segment:30,count:5,signals:'1:20 1:20 3분 5초'}); assert.equal(r.videoId,'dQw4w9WgXcQ'); assert.equal(r.segments.length,5); for(let i=1;i<r.segments.length;i++) assert(r.segments[i].start>=r.segments[i-1].end); });
ok('shorts url forms', () => { for (const u of ['https://youtu.be/dQw4w9WgXcQ','https://www.youtube.com/shorts/dQw4w9WgXcQ','youtube.com/live/dQw4w9WgXcQ']) assert.equal(C['shorts-planner'].parseYouTube(u),'dQw4w9WgXcQ'); });
ok('shorts invalid rejected', () => { assert.throws(() => C['shorts-planner'].run({url:'https://example.com/watch?v=dQw4w9WgXcQ',topic:'주제',duration:600,segment:30,count:5,signals:''})); assert.throws(() => C['shorts-planner'].run({url:'https://youtu.be/short',topic:'주제',duration:600,segment:30,count:5,signals:''})); });
ok('shorts boundary segment>duration', () => assert.throws(() => C['shorts-planner'].run({url:'https://youtu.be/dQw4w9WgXcQ',topic:'주제',duration:20,segment:30,count:1,signals:''})));
ok('shorts out-of-range signal warned', () => { const r = C['shorts-planner'].run({url:'https://youtu.be/dQw4w9WgXcQ',topic:'주제 test@example.com',duration:120,segment:30,count:2,signals:'9:59'}); assert(r.warnings.length>=1); assert(noPII(r.text.split('\n')[1])); });

// thumbnail-snap
ok('thumbnail ko', () => { const r = C['thumbnail-snap'].run({topic:'제주 카페 투어',keywords:'오션뷰, 노을',count:6,language:'ko'}); assert.equal(r.items.length,6); assert(r.items.some(x=>x.text.includes('제주'))); });
ok('thumbnail en/both + no invented digits', () => { const r = C['thumbnail-snap'].run({topic:'Lisbon sunset drive',keywords:'tram',count:6,language:'both'}); assert.equal(r.items.length,6); assert(!r.items.some(x=>/\d/.test(x.text))); });
ok('thumbnail empty/count rejected', () => { assert.throws(() => C['thumbnail-snap'].run({topic:'!!!',keywords:'',count:6,language:'ko'})); assert.throws(() => C['thumbnail-snap'].run({topic:'주제',keywords:'',count:13,language:'ko'})); });
ok('thumbnail PII stripped', () => { const r = C['thumbnail-snap'].run({topic:'새 키보드 리뷰 test@example.com 010-1234-5678',keywords:'',count:3,language:'ko'}); assert(noPII(r.text)); });

// script-snap
ok('script ko 30s', () => { const r = C['script-snap'].run({topic:'자취생 냉장고 정리',keywords:'유통기한, 투명 용기',duration:30,language:'ko'}); assert(r.text.includes('훅')); assert.equal(r.bounds.at(-1),30); });
ok('script en/both 600s', () => { const r = C['script-snap'].run({topic:'Morning routine',keywords:'habit',duration:600,language:'both'}); assert(r.text.includes('Hook')); assert.equal(r.bounds.at(-1),600); });
ok('script boundary rejected', () => { assert.throws(() => C['script-snap'].run({topic:'주제',keywords:'',duration:30.5,language:'ko'})); assert.throws(() => C['script-snap'].run({topic:'주제',keywords:'',duration:601,language:'ko'})); assert.throws(() => C['script-snap'].run({topic:'',keywords:'',duration:30,language:'ko'})); });
ok('script PII/html stripped', () => { const r = C['script-snap'].run({topic:'<script>alert(1)</script>제주 카페 test@example.com',keywords:'오션뷰',duration:30,language:'ko'}); assert(!r.text.includes('<script>')); assert(noPII(r.text)); });

// comment-snap
ok('comment thanks ko', () => { const r = C['comment-snap'].run({comment:'영상 너무 좋아요!',purpose:'thanks',count:3,language:'ko'}); assert.equal(r.items.length,3); });
ok('comment question placeholder en', () => { const r = C['comment-snap'].run({comment:'When is the next video?',purpose:'question',count:3,language:'en'}); assert(r.text.includes('[I will check')); });
ok('comment spam link warned + PII not repeated', () => { const r = C['comment-snap'].run({comment:'https://example.com 홍보 test@example.com 010-1234-5678',purpose:'calm',count:3,language:'ko'}); assert(r.warnings.length>=1); assert(noPII(r.text)); });
ok('comment empty/count rejected', () => { assert.throws(() => C['comment-snap'].run({comment:'😀',purpose:'thanks',count:3,language:'ko'})); assert.throws(() => C['comment-snap'].run({comment:'좋아요',purpose:'thanks',count:7,language:'ko'})); });

// hashtag-snap
ok('hashtag youtube ko', () => { const r = C['hashtag-snap'].run({topic:'리스본 노을 드라이브',keywords:'포르투갈, 트램',platform:'youtube',count:15,language:'ko'}); assert(r.tags.length<=15); assert.equal(new Set(r.tags.map(t=>t.toLowerCase())).size,r.tags.length); assert(r.text.includes('제목용 첫 3개')); });
ok('hashtag tiktok cap warned', () => { const r = C['hashtag-snap'].run({topic:'Lisbon drive',keywords:'tram, sunset',platform:'tiktok',count:20,language:'en'}); assert.equal(r.recommended.length,10); assert(r.warnings.length>=1); });
ok('hashtag dedupe + PII stripped', () => { const r = C['hashtag-snap'].run({topic:'제주 카페 https://example.com/jeju',keywords:'#Jeju, jeju, JEJU, 카페',platform:'instagram',count:10,language:'ko'}); assert(!r.text.toLowerCase().includes('#example')); assert.equal(r.tags.filter(t=>t.toLowerCase()==='#jeju').length,1); });
ok('hashtag empty/count rejected', () => { assert.throws(() => C['hashtag-snap'].run({topic:'https://example.com',keywords:'',platform:'youtube',count:10,language:'ko'})); assert.throws(() => C['hashtag-snap'].run({topic:'주제',keywords:'',platform:'youtube',count:31,language:'ko'})); });

// summary-snap
const src = '00:00 시작\n리스본 노을 드라이브를 시작합니다. 트램이 언덕을 오릅니다.\n01:30 노을\n노을빛이 강물에 비칩니다. 트램 종소리가 들립니다.\n03:10 마무리\n리스본의 저녁은 조용합니다. 드라이브를 마칩니다.';
ok('summary ko + chapters from source', () => { const r = C['summary-snap'].run({text:src,points:3,chapters:true}); assert.deepEqual(r.chapters.map(c=>c.slice(0,5)),['00:00','01:30','03:10']); assert(r.points.length===3); });
ok('summary en', () => { const r = C['summary-snap'].run({text:'The tram climbs the hill at sunset. The river reflects the evening light. Lisbon feels calm and warm tonight. The drive ends near the old town.',points:3,chapters:false}); assert(r.text.includes('One-line')); });
ok('summary no timestamps -> no invented chapters', () => { const r = C['summary-snap'].run({text:'첫 문장입니다 길게 씁니다. 둘째 문장도 길게 씁니다. 셋째 문장 역시 길게 씁니다.',points:3,chapters:true}); assert.equal(r.chapters.length,0); assert(r.warnings.length>=1); });
ok('summary PII stripped + empty rejected', () => { const r = C['summary-snap'].run({text:'겨울 캠핑을 시작합니다. 문의는 test@example.com 입니다. 모닥불이 따뜻합니다. 밤하늘이 맑습니다.',points:3,chapters:false}); assert(noPII(r.text)); assert.throws(() => C['summary-snap'].run({text:'😀😀',points:3,chapters:false})); assert.throws(() => C['summary-snap'].run({text:src,points:8,chapters:true})); });

// shortcut link params (?field=value autofill + autorun)
ok('shortcut params present in all tools', () => {
  for (const slug of tools) {
    const html = fs.readFileSync(path.join(root, slug, 'index.html'), 'utf8');
    assert(html.includes('URLSearchParams(location.search)'), slug + ': param parsing');
    assert(html.includes("querySelectorAll('[data-field]')"), slug + ': field fill');
    assert(html.includes("getElementById('run')"), slug + ': autorun');
  }
  const landing = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert(landing.includes('id="shortcut"') && landing.includes('id="scTool"'), 'landing shortcut section');
});
ok('shortcut param parsing values', () => {
  const p = new URLSearchParams('?topic=%EC%A0%9C%EC%A3%BC%EC%97%AC%ED%96%89&platform=youtube&language=ko&count=15&bogus=1');
  assert.equal(p.get('topic'), '제주여행');
  assert.equal(p.get('platform'), 'youtube');
  assert.equal(p.get('count'), '15');
  assert.equal(p.has('missing'), false);
});

console.log('\n' + passed + ' tests passed');
