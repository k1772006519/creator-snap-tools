import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tools = ['caption-snap','shorts-planner','thumbnail-snap','script-snap','comment-snap','hashtag-snap','summary-snap','full-pack','upload-pack','hook-snap'];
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

ok('summary invalid/duplicate chapters excluded + warned, sorted', () => { const r = C['summary-snap'].run({text:'03:10 마무리\n제주 카페 투어를 마칩니다. 오션뷰가 아름다웠습니다.\n00:00 시작\n제주 카페 투어를 시작합니다. 바다가 보입니다.\n01:30 오션뷰\n창밖으로 바다가 펼쳐집니다. 커피 향이 은은합니다.\n01:30 중복\n중복 시간 설명입니다. 테스트 문장입니다.\n99:99 잘못된 시간\n잘못된 타임스탬프 문장입니다. 챕터가 되면 안 됩니다.\n00:75 초 오류\n초가 잘못된 문장입니다. 챕터가 되면 안 됩니다.',points:3,chapters:true}); assert.deepEqual(r.chapters,['00:00 시작','01:30 오션뷰','03:10 마무리']); assert(r.warnings.some(w=>w.includes('제외'))); });
ok('summary chapters not starting at 00:00 warned', () => { const r = C['summary-snap'].run({text:'01:30 모닥불\n겨울 캠핑에서 모닥불을 피웠습니다. 밤하늘이 맑았습니다. 따뜻한 차를 마셨습니다.',points:3,chapters:true}); assert.deepEqual(r.chapters,['01:30 모닥불']); assert(r.warnings.some(w=>w.includes('00:00'))); });
ok('summary duplicate sentences deduped', () => { const r = C['summary-snap'].run({text:'같은 문장입니다 길게 씁니다. 같은 문장입니다 길게 씁니다. 같은 문장입니다 길게 씁니다. 다른 문장도 있습니다 길게요.',points:3,chapters:false}); assert.equal(r.points.length,2); assert(r.warnings.length>=1); });
ok('summary chapter title PII only -> single clear warning set', () => { const r = C['summary-snap'].run({text:'00:00 test@example.com\n여정을 시작합니다 길게 씁니다. 산을 올랐습니다 천천히요. 경치가 아름다웠습니다 정말로요.',points:3,chapters:true}); assert.equal(r.chapters.length,0); assert(!r.warnings.some(w=>w.includes('줄 시작에 타임스탬프가 없어'))); assert(r.warnings.some(w=>w.includes('제외'))); assert(noPII(r.text)); });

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


// 2026-12-31 audit regressions (existing tools)
ok('caption timestamp ms carry + arrow', () => { const r = C['caption-snap'].run({script:'안녕 --> 세상입니다. 반갑습니다.',duration:1.9999,maxChars:18}); assert(!r.srt.includes(',1000')); assert(!r.srt.split('\n').some(l=>l.includes('안녕 -->'))); });
ok('caption japanese + long number stripped + double space no warn', () => { const r = C['caption-snap'].run({script:'こんにちは世界です。今日は良い天気です。',duration:10,maxChars:18}); assert(r.cues.length>=1);
  const p = C['caption-snap'].run({script:'번호는 1234-5678-9012-3456 입니다. 감사합니다.',duration:10,maxChars:18}); assert(!p.text.includes('1234'));
  assert.equal(C['caption-snap'].run({script:'안녕  세상입니다. 반갑습니다.',duration:10,maxChars:18}).warnings.length,0); });
ok('thumbnail both balanced', () => { const r = C['thumbnail-snap'].run({topic:'제주 카페 투어',keywords:'오션뷰, 노을, 디저트',count:6,language:'both'}); assert.equal(r.items.length,6);
  assert(r.items.some(x=>/[가-힣]/.test(x.text)) && r.items.some(x=>/[A-Za-z]/.test(x.text))); assert.throws(() => C['thumbnail-snap'].run({topic:'주제',keywords:'',count:6,language:'fr'})); });
ok('script english labels + keyword cap warn', () => { const r = C['script-snap'].run({topic:'Morning routine',keywords:'a,b,c,d,e,f,g,h,i',duration:60,language:'en'}); assert(!r.text.includes('대사')); assert(r.warnings.length>=1); });
ok('comment bogus purpose + www spam warn', () => { assert.throws(() => C['comment-snap'].run({comment:'좋아요',purpose:'bogus',count:3,language:'ko'}));
  const r = C['comment-snap'].run({comment:'www.example.com 홍보합니다',purpose:'calm',count:3,language:'ko'}); assert(r.warnings.length>=1); });
ok('hashtag en no korean suffix + numeric tag excluded', () => { const r = C['hashtag-snap'].run({topic:'Lisbon sunset 2026',keywords:'tram',platform:'youtube',count:10,language:'en'}); assert(!r.text.includes('기록')); assert(!r.tags.includes('#2026')); });
ok('summary chapter cleanup', () => { const r = C['summary-snap'].run({text:'01:30 둘째 부분입니다 길게 씁니다.\n00:00 첫 부분입니다 길게 씁니다.\n00:75 잘못된 시간입니다 길게 씁니다.\n00:00 중복 시간입니다 길게 씁니다.',points:3,chapters:true});
  assert.deepEqual(r.chapters.map(c=>c.slice(0,5)),['00:00','01:30']); assert(r.warnings.length>=1); });
ok('shorts korean time + hour format', () => { const r = C['shorts-planner'].run({url:'https://www.youtube.com/v/dQw4w9WgXcQ',topic:'긴 영상',duration:7200,segment:60,count:3,signals:'5분 1시간 9:99'}); assert(r.text.includes('1:')); assert(r.warnings.length>=1); });

// new tools: full-pack / upload-pack / hook-snap
ok('full-pack ko sections', () => { const r = C['full-pack'].run({topic:'리스본 노을 드라이브',keywords:'포르투갈, 트램',platform:'youtube',language:'ko',duration:30});
  assert(r.text.includes('[후킹 문장 + 자막]') && r.text.includes('[고정댓글 후보]')); assert.equal(r.bounds.at(-1),30);
  assert(r.parts.hashtags.startsWith('#')); assert(!/\d/.test(r.titles.map(t=>t.text).join(''))); });
ok('full-pack en/both + default duration', () => { assert.equal(C['full-pack'].run({topic:'Lisbon drive',keywords:'tram',platform:'tiktok',language:'en',duration:''}).duration,30);
  assert(C['full-pack'].run({topic:'제주 카페',keywords:'',platform:'youtube',language:'both',duration:600}).text.includes('--- English ---')); });
ok('upload-pack title chars', () => { const r = C['upload-pack'].run({topic:'제주 카페 투어',keywords:'오션뷰, 노을',platform:'instagram',language:'ko'});
  for (const t of r.titles) assert.equal(t.chars,[...t.text].length); assert(!/\d/.test(r.parts.titles)); });
ok('hook-snap count + recommended', () => { const r = C['hook-snap'].run({topic:'자취생 냉장고 정리',keywords:'유통기한',platform:'youtube',language:'ko',count:9});
  assert.equal(r.items.length,9); assert(r.items.includes(r.recommended)); assert.equal(r.parts.hook,r.recommended.text); });
ok('new tools empty/invalid rejected', () => { for (const c of [C['full-pack'],C['upload-pack'],C['hook-snap']]) {
  assert.throws(() => c.run({topic:'  ',keywords:'',platform:'youtube',language:'ko',duration:30,count:9}));
  assert.throws(() => c.run({topic:'주제',keywords:'',platform:'vimeo',language:'ko',duration:30,count:9})); }
  assert.throws(() => C['full-pack'].run({topic:'주제',keywords:'',platform:'youtube',language:'ko',duration:601}));
  assert.throws(() => C['hook-snap'].run({topic:'주제',keywords:'',platform:'youtube',language:'ko',count:13})); });
ok('new tools PII stripped + double space ok', () => { for (const c of [C['full-pack'],C['upload-pack'],C['hook-snap']]) {
  const r = c.run({topic:'제주 카페 test@example.com 010-1234-5678',keywords:'오션뷰',platform:'youtube',language:'ko',duration:30,count:6});
  assert(noPII(r.text)); assert(r.warnings.length>=1);
  assert.equal(c.run({topic:'제주  카페',keywords:'',platform:'youtube',language:'ko',duration:30,count:6}).warnings.length,0); } });

console.log('\n' + passed + ' tests passed');
