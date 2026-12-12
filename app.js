/* ============================================================
   站点配置 —— 换站只需改这一段
   ============================================================ */
const CFG = {
  // 线路表：/api/ 是主源，/api2/ /api3/ 是备源（.api-proxy 写第2、3行才有）。
  // 主源拿不到数据时自动往后切；只配了一个源的站，后两条会 404，跳过即可。
  apis: ['/api/', '/api2/', '/api3/'],
  pageSize: 24,              // 每页数量
  hotCats: 12,               // 分类条最多展示几个

  // ⚠️ 题材站必填：用户点了具体题材（黑人 / 校服 / 男男GV / 熟女…）时，
  // 把题材词写在这里，全站内容都会被限定在这个题材内。
  // 留空 = 通用站（展示源站全量）。不填会被部署闸门拦下来。
  topic: '',                 // 例：'黑人'
  // 题材站的分类条：写这个题材内部的细分词，别照搬源站分类
  topicCats: [],             // 例：['黑人','BBC','混血','黑屌','欧美']

  // ── Mục AI ──────────────────────────────────────────────
  // Mỗi nguồn đánh mã thể loại AI khác nhau → khai báo theo đúng thứ tự线路:
  //   src[0] = nguồn chính (/api/), src[1] = /api2/, src[2] = /api3/
  // Mảng rỗng = nguồn đó không có mục này (giao diện sẽ mời đổi nguồn).
  aiTags: [
    { id: 'ai_all',   vi: 'Tất cả AI',  src: [[88, 122, 120], [60], [76, 98]] },
    { id: 'ai_face',  vi: 'Đổi mặt AI', src: [[88], [60], [76]] },
    { id: 'ai_short', vi: 'AI Short',   src: [[122], [], [98]] },
    { id: 'ai_comic', vi: 'AI Comic',   src: [[120], [], []] },
  ],
};

/* ── Tên thể loại tiếng Việt ─────────────────────────────
   Nguồn là tiếng Trung → đổi hết sang tiếng Việt cho khớp giao diện.
   Tên không có trong bảng thì cắt tiền tố "传媒-" rồi giữ nguyên. */
const CAT_VI = {
  '传媒-麻豆传媒': 'Madou Studio', '传媒-精东影业': 'Jingdong Studio',
  '传媒-蜜桃传媒': 'Mitao Studio', '传媒-果冻传媒': 'Guodong Studio',
  '传媒-星空无限传媒': 'Xingkong Studio', '传媒-SA国际传媒': 'SA Quốc tế',
  '传媒-性视界传媒': 'Xingshijie Studio', '传媒-天美传媒': 'Tianmei Studio',
  '传媒-皇家华人': 'Royal Hoa', '传媒-扣扣传媒': 'Koukou Studio',
  '传媒-91传媒': '91 Studio', '传媒-杏吧传媒': 'Xingba Studio',
  '传媒-起点传媒': 'Qidian Studio', '传媒-CCAV成人头条': 'CCAV Studio',
  '传媒-渡边传媒': 'Watanabe Studio', '传媒-辣椒原创': 'Lajiao Studio',
  '传媒-红斯灯影像': 'Hongsideng Studio', '传媒-情欲国潮': 'Qingyu Studio',
  '传媒-糖心传媒': 'Tangxin Studio', '传媒-乐播传媒': 'Lebo Studio',
  '传媒-葫芦影业': 'Hulu Studio', '传媒-其他传媒': 'Studio khác',
  '国产-自拍': 'Tự quay TQ', '国产-偷拍': 'Quay lén TQ', '国产-探花': 'Tanhua TQ',
  '国产-主播': 'Streamer TQ', '国产-节目企划': 'Gameshow TQ', '国产-网红': 'Hotgirl TQ',
  '国产-户外': 'Ngoài trời TQ', '国产-吃瓜': 'Phốt TQ', '国产-台湾JVID': 'JVID Đài Loan',
  '欧美-高清无码': 'Âu Mỹ · Không che', '欧美-高清有码': 'Âu Mỹ · Có che',
  '欧美-中文字幕': 'Âu Mỹ · Phụ đề',
  '日本-中文字幕': 'Nhật · Phụ đề', '日本-无码流出': 'Nhật · Không che',
  '日本-高清有码': 'Nhật · Có che HD', '日本-东京热': 'Tokyo Hot',
  '日本-一本道': '1Pondo', '日本-素人': 'Nhật · Amateur',
  '韩国-主播': 'Streamer Hàn',
  '明星网黄': 'Hotgirl nổi tiếng', '刘玥': 'Liu Yue', '玩偶姐姐': 'Doll Sister',
  '台湾粉红兔': 'Taiwan Pink Rabbit', '饼干姐姐': 'Binggan', '台北娜娜': 'Taipei Nana',
  '柚子猫': 'Youzimao', '桥本香菜': 'Hashimoto Kana', '小欣奈': 'Xiaoxinnai',
  '御梦子': 'Yumengzi', '捅主任': 'Tongzhuren', '水冰月': 'Shuibingyue',
  '黑椒盖饭': 'Heijiao Gaifan', '冉冉学姐': 'Ranran', '粉色情人': 'Fense Qingren',
  '鸡教练': 'Jijiaolian', '唐伯虎': 'Tangbohu', '地雷系': 'Jileixi',
  '白菜妹妹': 'Baicai Meimei', '小二先生': 'Xiaoer Xiansheng',
  '男同': 'Gay', '小众女同': 'Les', 'TS人妖': 'Trans (TS)',
  '恐怖色情': 'Kinh dị 18+', '人兽杂交': 'Thú tính', '迷奸强奸': 'Cưỡng bức',
  '重口味': 'Nặng đô', 'SM虐待': 'SM', 'NTR 绿帽': 'NTR',
  '伦理道德': 'Đạo lý', '道德伦理': 'Đạo lý',
  '热门大瓜': 'Tin hot', '必看大瓜': 'Tin hot nhất', '网红黑料': 'Hotgirl · phốt',
  '海外吃瓜': 'Phốt quốc tế', '吃瓜新闻': 'Tin phốt', '学生校园': 'Học đường',
  '领导官员': 'Quan chức', '裸贷黑料': 'Vay ảnh nóng', '白虎萌妹': 'Gái non',
  '偷拍自拍': 'Quay lén · tự quay', '直播大秀': 'Live show', '水果派': 'Fruit Pie',
  '动漫-黄漫': 'Hentai', '动漫-里番中字': 'Anime 18+', 'AV解说': 'Review AV',
  'AI换脸': 'AI đổi mặt', 'AI短剧': 'AI Short', 'AI漫剧': 'AI Comic',
  'AI魔改': 'AI Remix', 'AI制作': 'Sản xuất bằng AI',
};
const viCat = n => {
  const s = String(n ?? '').trim();
  if (!s) return '';
  if (CAT_VI[s]) return CAT_VI[s];
  if (s.startsWith('传媒-')) return s.slice(3);
  return s;
};

/* ── 工具 ───────────────────────────── */
const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const esc = t => String(t ?? '').replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function api(params, allowFailover = true) {
  const u = new URL(CFG.apis[S.line], location.origin);
  Object.entries(params).forEach(([k, v]) => v != null && u.searchParams.set(k, v));
  try {
    const r = await fetch(u, { headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } catch (e) {
    // 当前线路拿不到数据 → 顺次试下一条，全试完才真报错
    if (allowFailover) {
      for (let i = S.line + 1; i < CFG.apis.length; i++) {
        if (S.dead.has(i)) continue;
        try {
          const u2 = new URL(CFG.apis[i], location.origin);
          Object.entries(params).forEach(([k, v]) => v != null && u2.searchParams.set(k, v));
          const r2 = await fetch(u2, { headers: { Accept: 'application/json' } });
          if (!r2.ok) { S.dead.add(i); continue; }
          S.line = i;                       // 切过去，后续都走这条
          return await r2.json();
        } catch (_) { S.dead.add(i); }
      }
    }
    throw e;
  }
}

/* ── 状态 ───────────────────────────── */
const S = { cat: '', kw: '', page: 1, pages: 1, total: 0, list: [], cats: [], loading: false,
            line: 0, dead: new Set(), ai: '', aiEmpty: false };

/* ── 骨架屏 ─────────────────────────── */
const skeleton = (n = 18) =>
  `<div class="grid">${'<div class="sk"></div>'.repeat(n)}</div>`;

/* ── 卡片 ───────────────────────────── */
function card(v) {
  const tag = v.vod_remarks || '';
  const cat = viCat(v.type_name);
  const isAi = /AI/i.test(v.type_name || '');
  const yr = (v.vod_time || '').slice(0, 4);
  const code = (v.vod_name || '').match(/^[A-Z]{2,5}[-\s]?\d{2,5}/i);
  return `<article class="card" data-id="${v.vod_id}" tabindex="0">
    <div class="thumb">
      ${isAi ? '<span class="badge badge-ai">AI</span>' : (code ? `<span class="badge badge-tag">${esc(code[0])}</span>` : '')}
      ${tag ? `<span class="badge badge-hd">${esc(tag)}</span>` : ''}
      <img data-src="${esc(v.vod_pic || '')}" alt="${esc(v.vod_name)}" loading="lazy">
      <span class="play-hint"><span>
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
      </span></span>
    </div>
    <div class="c-name">${esc(v.vod_name)}</div>
    <div class="c-sub">
      ${cat ? `<span class="c-cat">${esc(cat)}</span>` : ''}
      ${yr ? `<span>${yr}</span>` : ''}
    </div>
  </article>`;
}

/* ── 懒加载 ─────────────────────────── */
const io = new IntersectionObserver(es => {
  es.forEach(e => {
    if (!e.isIntersecting) return;
    const img = e.target;
    io.unobserve(img);
    const src = img.dataset.src;
    if (!src) return;
    img.src = src;
    img.onload = () => img.classList.add('in');
    img.onerror = () => { img.style.display = 'none'; };
  });
}, { rootMargin: '260px' });

const bindLazy = root => $$('img[data-src]', root).forEach(i => io.observe(i));

/* ── 分类 ───────────────────────────── */
// 苹果CMS 只有 ac=list 会返回 class 分类表，videolist 不带，所以单独拉一次
async function loadCats() {
  try {
    // 题材站用自己的细分词当分类条（源站分类跟用户要的题材没关系）
    if (CFG.topic && CFG.topicCats.length) {
      S.cats = CFG.topicCats.map(w => ({ type_id: 'kw:' + w, type_name: w }));
      renderCats();
      return;
    }
    const d = await api({ ac: 'list' });
    if (d.class?.length) { S.cats = leafCats(d.class); renderCats(); }
  } catch (e) { /* 分类拉不到不影响列表 */ }
}

// 苹果CMS 的父分类（如「日本AV」）本身挂 0 部片，片子全在子分类里。
// 点父分类会出现空白页，所以只展示叶子分类；源没有父子结构时回退全量。
function leafCats(all) {
  const parents = new Set(all.map(c => String(c.type_pid)));
  const leaves = all.filter(c => !parents.has(String(c.type_id)));
  return leaves.length ? leaves : all;
}

function renderCats() {
  const box = $('#catsIn');
  const items = [{ type_id: '', type_name: 'Tất cả' },
                 { type_id: 'ai', type_name: '✦ AI' },
                 ...S.cats.slice(0, CFG.hotCats).map(c => ({ type_id: c.type_id, type_name: viCat(c.type_name) }))];
  box.innerHTML = items.map(c => {
    const on = c.type_id === 'ai' ? !!S.ai : (!S.ai && String(c.type_id) === String(S.cat));
    return `<button class="cat${on ? ' on' : ''}${c.type_id === 'ai' ? ' cat-ai' : ''}" data-id="${c.type_id}">${esc(c.type_name)}</button>`;
  }).join('');
}

/* ── 列表 ───────────────────────────── */
async function load(reset = false) {
  if (S.loading) return;
  S.loading = true;
  const app = $('#app');
  if (reset) { S.page = 1; S.list = []; S.aiEmpty = false; app.innerHTML = skeleton(); }

  try {
    if (S.ai) { await loadAi(); return; }

    // videolist 返回完整字段（含 vod_pic 封面 + vod_play_url 播放地址）；
    // ac=list 只有 8 个字段没有图，用它列表页会全是空白
    // pagesize 是苹果CMS 控制每页条数的参数（不是 limit）；不支持的源会自动忽略，无害
    // 题材站：topic 始终参与筛选，用户搜索时叠加在题材之内
    const wd = [CFG.topic, S.kw].filter(Boolean).join(' ') || null;
    const d = await api({ ac: 'videolist', pg: S.page, pagesize: CFG.pageSize,
                          t: (CFG.topic ? null : (S.cat || null)), wd });
    S.pages = d.pagecount || 1;
    S.total = d.total || 0;
    S.list.push(...(d.list || []));
    render();
  } catch (e) {
    app.innerHTML = state('load-fail', 'Không tải được nội dung', 'Kiểm tra kết nối mạng rồi thử lại');
  } finally {
    S.loading = false;
  }
}

/* ── Mục AI ─────────────────────────────
   Mỗi nguồn có mã thể loại AI riêng. Một mục có thể gồm nhiều thể loại
   (vd "Tất cả AI" = đổi mặt + short + comic) → lấy song song rồi trộn đều
   để trang đầu không bị một thể loại chiếm hết. */
async function loadAi() {
  const app = $('#app');
  const tag = CFG.aiTags.find(t => t.id === S.ai) || CFG.aiTags[0];
  const ids = (tag.src[S.line] || []).slice();
  S.aiEmpty = false;

  if (!ids.length) {                       // nguồn đang dùng không có mục này
    S.list = []; S.total = 0; S.pages = 1; S.aiEmpty = true;
    render(); S.loading = false; return;
  }

  const per = Math.max(6, Math.ceil(CFG.pageSize / ids.length));
  const parts = (await Promise.all(ids.map(id =>
    api({ ac: 'videolist', pg: S.page, pagesize: per, t: id }).catch(() => null)))).filter(Boolean);
  if (!parts.length) throw new Error('no ai data');

  S.pages = Math.min(...parts.map(d => d.pagecount || 1));
  S.total = parts.reduce((s, d) => s + (d.total || 0), 0);

  const seen = new Set(S.list.map(v => String(v.vod_id)));
  const buckets = parts.map(d => (d.list || []).filter(v => !seen.has(String(v.vod_id))));
  const out = [];
  while (out.length < CFG.pageSize && buckets.some(b => b.length)) {
    for (const b of buckets) {
      const v = b.shift();
      if (v && out.length < CFG.pageSize) out.push(v);
    }
  }
  S.list.push(...out);
  render();
  S.loading = false;
}

function state(kind, title, sub) {
  const ico = kind === 'empty'
    ? '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'
    : '<circle cx="12" cy="12" r="10"/><path d="M12 8v5M12 16h.01"/>';
  return `<div class="state">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">${ico}</svg>
    <p>${esc(title)}</p><small>${esc(sub)}</small></div>`;
}

/* Thanh chọn nhanh trong mục AI */
function aiBar() {
  if (!S.ai) return '';
  const chips = CFG.aiTags.map(t =>
    `<button class="ai-tab${t.id === S.ai ? ' on' : ''}" data-ai="${t.id}">${esc(t.vi)}</button>`).join('');
  return `<div class="ai-hd">
    <div class="ai-lead">
      <span class="ai-mark">AI</span>
      <div class="ai-lead-txt">
        <b>Phim AI</b>
        <small>Nội dung tạo / ghép mặt bằng AI — cập nhật liên tục</small>
      </div>
    </div>
    <div class="ai-tabs">${chips}</div>
  </div>`;
}

function render() {
  const app = $('#app');
  if (S.aiEmpty) {
    app.innerHTML = aiBar() + `<div class="state">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 8v5M12 16h.01"/></svg>
      <p>Nguồn đang dùng không có mục này</p>
      <small>Đổi sang nguồn khác để xem tiếp</small>
      <div class="state-btn"><button id="aiSwitch" type="button">Đổi nguồn</button></div>
    </div>`;
    return;
  }
  if (!S.list.length) {
    app.innerHTML = aiBar() + state('empty',
      S.kw ? `Không tìm thấy “${S.kw}”` : 'Mục này hiện chưa có gì',
      'Thử từ khoá hoặc mục khác xem');
    return;
  }
  const aiName = CFG.aiTags.find(t => t.id === S.ai)?.vi;
  const title = S.ai ? `AI · ${aiName}`
    : S.kw ? `Tìm: “${S.kw}”`
    : (viCat(S.cats.find(c => String(c.type_id) === String(S.cat))?.type_name) || 'Mới cập nhật');
  app.innerHTML = `
    ${aiBar()}
    <div class="sec-hd">
      <h2>${esc(title)}</h2>
      <span class="meta">${S.total.toLocaleString('vi-VN')} phim · Trang ${S.page}/${S.pages}</span>
    </div>
    <div class="grid">${S.list.map(card).join('')}</div>
    ${S.page < S.pages ? '<div class="more"><button id="moreBtn">Xem thêm</button></div>' : ''}`;
  bindLazy(app);
}

/* ── 播放 ───────────────────────────── */
let hls = null;
async function play(id) {
  const mask = $('#pmask');
  mask.hidden = false;
  document.body.style.overflow = 'hidden';
  $('#pTitle').textContent = 'Đang tải…';
  $('#eps').innerHTML = '';
  hideFallback();

  try {
    // 列表用 videolist 已带 vod_play_url，命中就不用再请求详情（快一倍）
    let v = S.list.find(x => String(x.vod_id) === String(id));
    if (!v?.vod_play_url) {
      const d = await api({ ac: 'detail', ids: id });
      v = d.list?.[0];
    }
    if (!v) throw new Error('no data');
    $('#pTitle').textContent = v.vod_name || 'Phát';

    // Tách tập: mỗi tập là "tên$https://..."; dùng lastIndexOf vì URL có thể chứa '$'
    const eps = (v.vod_play_url || '').split('#').map(s => {
      const i = s.lastIndexOf('$');
      if (i < 0) return null;
      const name = s.slice(0, i).trim();
      const url = s.slice(i + 1).trim();
      return url ? { name: name || 'Phát', url } : null;
    }).filter(Boolean);
    if (!eps.length) throw new Error('no source');

    if (eps.length > 1) {
      $('#eps').innerHTML = eps.map((e, i) =>
        `<button class="ep${i === 0 ? ' on' : ''}" data-u="${esc(e.url)}">${esc(e.name)}</button>`).join('');
    }
    src(eps[0].url);
  } catch (e) {
    $('#pTitle').textContent = 'Phát';
    showFallback('', 'Phim này hiện chưa có nguồn phát', 'Thử phim khác nhé, các phim khác vẫn xem bình thường');
  }
}

// 播放失败兜底：绝不能留一个黑掉的空播放器
function showFallback(url, why, tip) {
  const box = $('#pfall');
  $('#pfWhy').textContent = why || 'Nguồn này tạm thời không mở được';
  $('#pfTip').textContent = tip || 'Lỗi từ máy chủ nguồn phim, thử tập khác hoặc phim khác';
  const a = $('#pfLink');
  if (url) { a.href = url; a.hidden = false; } else { a.hidden = true; }
  // 还有没试过的线路时，给用户一个"换条线路"的出路（今天这类源站故障只能靠它救）
  $('#pfSwitch').hidden = !hasOtherLine();
  box.hidden = false;
  // 播不了还留着进度条会误导用户以为能拖动，一并收掉
  $('#video').removeAttribute('controls');
}
// 除当前线路外，还有没有没被判死的线路
const hasOtherLine = () =>
  CFG.apis.some((_, i) => i !== S.line && !S.dead.has(i));

// 换线路：整站数据换一套源重新来（不同源的片子不同，没法接着播同一部）
async function switchLine(keepAi = false) {
  const cur = S.line;
  for (let k = 1; k <= CFG.apis.length; k++) {
    const i = (cur + k) % CFG.apis.length;
    if (i === cur || S.dead.has(i)) continue;
    S.line = i;
    try {
      const d = await api({ ac: 'list' }, false);   // 探一下这条线路活不活
      if (!d || !(d.class || d.list)) throw new Error('empty');
      closePlayer();
      S.cat = ''; S.kw = ''; S.cats = [];
      if (!keepAi) S.ai = '';
      if ($('#q')) { $('#q').value = ''; $('#clr').hidden = true; }
      loadCats(); load(true);
      window.scrollTo({ top: 0 });
      return;
    } catch (_) {
      S.dead.add(i);
    }
  }
  S.line = cur;
  $('#pfWhy').textContent = 'Các nguồn khác cũng không kết nối được';
  $('#pfTip').textContent = 'Nguồn phim có thể đang bảo trì, thử lại sau ít phút';
  $('#pfSwitch').hidden = true;
}

const hideFallback = () => {
  clearTimeout(playTimer);
  $('#pfall').hidden = true;
  $('#video').setAttribute('controls', '');
};

let playTimer = null;

function src(url) {
  const video = $('#video');
  hideFallback();
  if (hls) { hls.destroy(); hls = null; }

  // 总超时兜底：不管因为什么原因（hls 不报错、切片挂了、证书过期…），
  // 到点还没播起来就给用户一个交代，绝不留黑屏。
  clearTimeout(playTimer);
  playTimer = setTimeout(() => {
    if (video.readyState < 2) {
      showFallback(url, 'Nguồn này tạm thời không mở được',
        'Không kết nối được máy chủ nguồn, thử đổi nguồn hoặc đổi phim');
    }
  }, 12000);
  video.oncanplay = () => clearTimeout(playTimer);

  // ⚠️ 顺序不能反：Chrome 对 m3u8 的 canPlayType 会返回 "maybe"（其实播不好），
  // 先判 canPlayType 会导致 hls.js 永远用不上、重试与多码率全失效。
  // 只有 Safari/iOS（不支持 MSE，Hls.isSupported() 为 false）才走原生。
  if (window.Hls?.isSupported()) {
    hls = new Hls({ maxBufferLength: 30 });
    hls.loadSource(url);
    hls.attachMedia(video);
    hls.on(Hls.Events.MANIFEST_PARSED, () => video.play().catch(() => {}));
    hls.on(Hls.Events.ERROR, (_, d) => {
      if (!d.fatal) return;
      // 网络类错误先自愈重试一次，仍失败才提示（切片偶发超时很常见）
      // 注意：manifest 加载失败时 hls 只报这一次 fatal，startLoad() 也救不回来，
      // 所以重试归重试，最终能不能播一律交给上面的总超时判定。
      if (d.type === Hls.ErrorTypes.NETWORK_ERROR && !hls._retried) {
        hls._retried = true; hls.startLoad(); return;
      }
      if (d.type === Hls.ErrorTypes.MEDIA_ERROR && !hls._recovered) {
        hls._recovered = true; hls.recoverMediaError(); return;
      }
      showFallback(url, 'Nguồn này tạm thời không mở được',
        'Không kết nối được máy chủ nguồn, thử tập khác hoặc phim khác; hoặc mở bằng trình phát ngoài');
    });
  } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
    video.src = url;                          // Safari / iOS 原生 HLS
    video.onerror = () => showFallback(url, 'Nguồn này tạm thời không mở được');
  } else {
    video.src = url;
    video.onerror = () => showFallback(url, 'Nguồn này tạm thời không mở được');
  }
  video.play().catch(() => {});
}

function closePlayer() {
  $('#pmask').hidden = true;
  hideFallback();
  document.body.style.overflow = '';
  const v = $('#video');
  v.pause(); v.removeAttribute('src'); v.load();
  if (hls) { hls.destroy(); hls = null; }
}

/* ── 事件 ───────────────────────────── */
document.addEventListener('click', e => {
  const tab = e.target.closest('.ai-tab');
  if (tab) { S.ai = tab.dataset.ai; S.cat = ''; S.kw = ''; renderCats(); load(true); window.scrollTo({ top: 0 }); return; }

  if (e.target.closest('#aiSwitch')) { switchLine(true); return; }

  const cat = e.target.closest('.cat');
  if (cat) {
    const id = cat.dataset.id;
    if (id === 'ai') {                       // mục AI: mặc định vào "Tất cả AI"
      S.ai = 'ai_all'; S.cat = ''; S.kw = '';
      $('#q').value = ''; $('#clr').hidden = true;
    } else if (id.startsWith('kw:')) {       // 题材站的分类条是关键词（kw:xxx）
      S.ai = ''; S.cat = id; S.kw = id.slice(3);
    } else {
      S.ai = ''; S.cat = id; S.kw = '';
    }
    $('#q').value = ''; $('#clr').hidden = true;
    renderCats(); load(true); window.scrollTo({ top: 0 }); return;
  }

  const card = e.target.closest('.card');
  if (card) { play(card.dataset.id); return; }

  if (e.target.closest('#moreBtn')) { S.page++; load(); return; }

  const ep = e.target.closest('.ep');
  if (ep) { $$('.ep').forEach(x => x.classList.remove('on')); ep.classList.add('on'); src(ep.dataset.u); return; }

  if (e.target.closest('#pfSwitch')) { switchLine(); return; }

  if (e.target.closest('#pclose') || e.target === $('#pmask')) { closePlayer(); return; }

  if (e.target.closest('#clr')) { $('#q').value = ''; $('#clr').hidden = true; S.kw = ''; load(true); return; }

  if (e.target.closest('#menuBtn')) {
    const c = $('#cats');
    c.style.display = c.style.display === 'none' ? '' : 'none';
  }
});

document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#pmask').hidden) closePlayer(); });

let timer;
$('#q').addEventListener('input', e => {
  $('#clr').hidden = !e.target.value;
  clearTimeout(timer);
  timer = setTimeout(() => {
    S.kw = e.target.value.trim(); S.cat = ''; S.ai = ''; renderCats(); load(true);
  }, 420);
});
$('#searchForm').addEventListener('submit', e => e.preventDefault());

/* ── Cổng 18+ ───────────────────────── */
// Chỉ hỏi một lần, nhớ trên máy người dùng
const GATE_KEY = 'dd_age_ok';
function initGate() {
  const g = $('#gate');
  if (!g) return;
  let passed = false;
  try { passed = localStorage.getItem(GATE_KEY) === '1'; } catch (_) {}
  if (passed) { g.hidden = true; return; }
  g.hidden = false;
  document.body.style.overflow = 'hidden';
  $('#gateOk').addEventListener('click', () => {
    try { localStorage.setItem(GATE_KEY, '1'); } catch (_) {}
    g.hidden = true;
    document.body.style.overflow = '';
  });
}

/* ── 启动 ───────────────────────────── */
initGate();
$('#app').innerHTML = skeleton();
loadCats();
load(true);
