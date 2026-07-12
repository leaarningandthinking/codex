/**
 * Codex 中文文档站 - 左侧栏（页面树 + 本页目录 + 关键词搜索）
 * 纯前端、零依赖。挂载条件：仅当页面存在 .content（内容页）时渲染；首页等落地页自动跳过。
 * 用法：在内容页 </body> 前加 <script src="sidebar.js" defer></script>
 */
(function () {
  'use strict';

  const TREE_URL = '/nav-tree.json';
  const INDEX_URL = '/search-index.json';

  const CSS = `
  .codex-layout { display: flex; gap: 32px; max-width: 1200px; margin: 0 auto; padding: 0 20px; align-items: flex-start; }
  .codex-layout .content { max-width: none; margin: 0; flex: 1 1 auto; min-width: 0; padding-left: 0; padding-right: 0; }
  .codex-sidebar {
    width: 264px; flex: 0 0 264px; align-self: stretch;
    position: sticky; top: calc(var(--nav-h) + 20px);
    max-height: calc(100vh - var(--nav-h) - 40px); overflow-y: auto;
    padding: 28px 16px; font-size: 13px; border-right: 1px solid var(--border);
  }
  .codex-sidebar::-webkit-scrollbar { width: 8px; }
  .codex-sidebar::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }
  .sb-search-wrap { position: sticky; top: 0; background: var(--bg); padding-bottom: 8px; margin-bottom: 8px; z-index: 5; }
  .sb-search-wrap input {
    width: 100%; box-sizing: border-box; padding: 9px 12px; border-radius: 10px;
    border: 1px solid var(--border); background: var(--surface); color: var(--text);
    font-size: 13px; font-family: inherit; outline: none;
  }
  .sb-search-wrap input:focus { border-color: var(--accent); }
  .sb-results {
    position: absolute; left: 0; right: 0; top: calc(100% + 4px);
    background: var(--surface); border: 1px solid var(--border); border-radius: 10px;
    box-shadow: var(--shadow-md); max-height: 320px; overflow-y: auto; z-index: 30; display: none;
  }
  .sb-result { display: block; padding: 9px 12px; border-bottom: 1px solid var(--border); text-decoration: none; color: var(--text); }
  .sb-result:last-child { border-bottom: none; }
  .sb-result:hover { background: var(--surface2); }
  .sb-result .r-group { font-size: 11px; color: var(--muted); }
  .sb-result .r-title { font-size: 13px; font-weight: 600; margin-top: 1px; }
  .sb-result .r-snippet { font-size: 12px; color: var(--text2); margin-top: 2px; line-height: 1.5; }
  .sb-result mark { background: var(--accent-bg); color: var(--accent); padding: 0 2px; border-radius: 3px; }
  .sb-section-title { font-size: 11px; text-transform: uppercase; letter-spacing: .5px; color: var(--muted); font-weight: 700; margin: 16px 0 6px; }
  .sb-tree, .sb-toc { list-style: none; margin: 0; padding: 0; }
  .sb-tree li > a, .sb-toc a {
    display: block; padding: 6px 10px; border-radius: 8px; color: var(--text2);
    text-decoration: none; transition: background .15s, color .15s;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .sb-tree li > a:hover, .sb-toc a:hover { background: var(--surface2); color: var(--text); }
  .sb-tree li > a.active { background: var(--accent-bg); color: var(--accent); font-weight: 600; }
  .sb-toc a { padding-left: 10px; border-left: 2px solid var(--border); border-radius: 0; font-size: 12.5px; }
  .sb-toc a.lvl-3 { padding-left: 22px; font-size: 12px; color: var(--muted); }
  .sb-toc a.active { border-left-color: var(--accent); color: var(--accent); font-weight: 600; }
  /* nested tree support */
  .sb-parent { display: flex; align-items: center; }
  .sb-parent > a { flex: 1; min-width: 0; }
  .sb-twisty {
    flex: 0 0 20px; width: 20px; height: 20px; display: inline-flex; align-items: center; justify-content: center;
    cursor: pointer; border-radius: 4px; font-size: 10px; color: var(--muted); line-height: 1;
    user-select: none; transition: transform .15s, color .15s; margin-left: 2px;
  }
  .sb-twisty:hover { color: var(--text); background: var(--surface2); }
  .sb-twisty.open { transform: rotate(90deg); }
  .sb-children { list-style: none; margin: 0; padding: 0 0 0 16px; display: none; }
  .sb-children.open { display: block; }
  .sb-children a { font-size: 12.5px; padding: 4px 10px; }
  .sb-toggle { display: none; }
  @media (max-width: 1024px) {
    .codex-layout { display: block; padding: 0 20px; }
    .codex-layout .content { max-width: 820px; margin: 0 auto; padding-left: 20px; padding-right: 20px; }
    .codex-sidebar {
      display: none; position: fixed; top: var(--nav-h); left: 0; bottom: 0; width: 280px;
      max-height: none; background: var(--surface); z-index: 200; padding: 20px 16px;
      box-shadow: var(--shadow-md); overflow-y: auto;
    }
    .codex-sidebar.open { display: block; }
    .sb-toggle {
      display: inline-flex; align-items: center; gap: 6px; position: fixed; left: 16px; bottom: 20px; z-index: 210;
      background: var(--accent); color: #fff; border: none; border-radius: 24px; padding: 10px 16px;
      font-size: 13px; font-weight: 600; cursor: pointer; box-shadow: var(--shadow-md); font-family: inherit;
    }
    .sb-overlay { display: none; position: fixed; inset: var(--nav-h) 0 0 0; background: rgba(0,0,0,.35); z-index: 190; }
    .sb-overlay.open { display: block; }
  }
  `;

  function slugify(s) {
    return String(s).trim().toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w一-龥-]/g, '')
      .replace(/-+/g, '-').replace(/^-|-$/g, '');
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  async function loadJSON(url) {
    try { const r = await fetch(url); if (!r.ok) return null; return await r.json(); }
    catch (e) { return null; }
  }

  function buildLayout() {
    const content = document.querySelector('.content');
    const layout = document.createElement('div');
    layout.className = 'codex-layout';
    content.parentNode.insertBefore(layout, content);
    const aside = document.createElement('aside');
    aside.className = 'codex-sidebar';
    aside.id = 'codexSidebar';
    layout.appendChild(aside);
    layout.appendChild(content);
    return aside;
  }

  function renderSearch(aside, data) {
    const wrap = document.createElement('div');
    wrap.className = 'sb-search-wrap';
    wrap.innerHTML = '<div class="sb-search"><input type="search" placeholder="🔍 搜索文档…" aria-label="搜索文档"></div><div class="sb-results"></div>';
    aside.appendChild(wrap);
    const input = wrap.querySelector('input');
    const results = wrap.querySelector('.sb-results');
    if (!data || !data.length) { input.disabled = true; input.placeholder = '搜索索引暂不可用'; return; }
    let timer;
    const go = () => { results.innerHTML = runSearch(input.value, data); results.style.display = results.innerHTML ? 'block' : 'none'; };
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(go, 120); });
    input.addEventListener('focus', () => { if (input.value) go(); });
    document.addEventListener('click', e => { if (!wrap.contains(e.target)) results.style.display = 'none'; });
  }

  function runSearch(q, data) {
    const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return '';
    const scored = [];
    for (const p of data) {
      let score = 0;
      const title = (p.title || '').toLowerCase();
      const text = (p.text || '').toLowerCase();
      const heads = (p.headings || []).join(' ').toLowerCase();
      for (const t of terms) {
        if (title.includes(t)) score += 10;
        if (heads.includes(t)) score += 5;
        const c = text.split(t).length - 1; if (c > 0) score += Math.min(c, 5);
      }
      if (score > 0) scored.push({ p, score });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 8).map(({ p }) => {
      const snip = makeSnippet(p, terms[0]);
      return '<a class="sb-result" href="' + p.url + '">' +
        '<div class="r-group">' + escapeHtml(p.group || '') + '</div>' +
        '<div class="r-title">' + highlight(p.title || p.url, terms) + '</div>' +
        '<div class="r-snippet">' + highlight(snip, terms) + '</div></a>';
    }).join('');
  }

  function makeSnippet(p, term) {
    const text = p.text || '';
    const i = text.toLowerCase().indexOf(term);
    if (i < 0) return text.slice(0, 90);
    const s = Math.max(0, i - 30);
    return (s > 0 ? '…' : '') + text.slice(s, s + 100) + '…';
  }

  function highlight(s, terms) {
    let out = escapeHtml(s);
    for (const t of terms) {
      if (!t) continue;
      try { out = out.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>'); }
      catch (e) { /* ignore bad regex */ }
    }
    return out;
  }

  function renderTree(aside, tree, curKey) {
    (tree || []).forEach(g => {
      const head = document.createElement('div');
      head.className = 'sb-section-title';
      head.textContent = g.group;
      aside.appendChild(head);
      const ul = document.createElement('ul');
      ul.className = 'sb-tree';
      (g.items || []).forEach(it => {
        const li = document.createElement('li');
        if (it.children && it.children.length) {
          // chapter with sub-sections
          const wrap = document.createElement('div');
          wrap.className = 'sb-parent';
          const a = document.createElement('a');
          a.href = it.href; a.textContent = it.label;
          if (it.key === curKey) a.className = 'active';
          const tw = document.createElement('span');
          tw.className = 'sb-twisty';
          tw.textContent = '▶';
          tw.title = '展开/折叠';
          wrap.appendChild(a); wrap.appendChild(tw);
          li.appendChild(wrap);
          // child list
          const sub = document.createElement('ul');
          sub.className = 'sb-children';
          it.children.forEach(ch => {
            const sli = document.createElement('li');
            const sa = document.createElement('a');
            sa.href = ch.href; sa.textContent = ch.label;
            if (ch.key === curKey) sa.className = 'active';
            sli.appendChild(sa); sub.appendChild(sli);
          });
          li.appendChild(sub);
          // toggle
          tw.addEventListener('click', e => {
            e.preventDefault(); e.stopPropagation();
            const open = sub.classList.toggle('open');
            tw.classList.toggle('open', open);
            tw.textContent = open ? '▼' : '▶';
          });
        } else {
          // flat item (no children)
          const a = document.createElement('a');
          a.href = it.href; a.textContent = it.label;
          if (it.key === curKey) a.className = 'active';
          li.appendChild(a);
        }
        ul.appendChild(li);
      });
      aside.appendChild(ul);
    });
  }

  function renderToc(aside) {
    const body = document.querySelector('.post-body');
    if (!body) return;
    const heads = Array.from(body.querySelectorAll('h2, h3'));
    if (heads.length < 2) return;
    const title = document.createElement('div');
    title.className = 'sb-section-title';
    title.textContent = '本页目录';
    aside.appendChild(title);
    const ul = document.createElement('ul');
    ul.className = 'sb-toc';
    const observers = [];
    heads.forEach((h, idx) => {
      if (!h.id) h.id = 'toc-' + slugify(h.textContent) + '-' + idx;
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#' + h.id; a.textContent = h.textContent;
      a.className = h.tagName === 'H3' ? 'lvl-3' : 'lvl-2';
      li.appendChild(a); ul.appendChild(li);
      observers.push({ a, h });
    });
    aside.appendChild(ul);
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          observers.forEach(o => o.a.classList.remove('active'));
          const ob = observers.find(o => o.h === en.target);
          if (ob) ob.a.classList.add('active');
        }
      });
    }, { rootMargin: '-70px 0px -70% 0px', threshold: 0 });
    heads.forEach(h => io.observe(h));
  }

  function currentKey() {
    const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    return file.replace(/\.html?$/, '') || 'index';
  }

  function setupMobile(aside) {
    if (window.matchMedia('(min-width: 1025px)').matches) return;
    const btn = document.createElement('button');
    btn.className = 'sb-toggle'; btn.textContent = '☰ 目录';
    document.body.appendChild(btn);
    const ov = document.createElement('div'); ov.className = 'sb-overlay'; document.body.appendChild(ov);
    const close = () => { aside.classList.remove('open'); ov.classList.remove('open'); };
    btn.addEventListener('click', () => { const open = aside.classList.toggle('open'); ov.classList.toggle('open', open); });
    ov.addEventListener('click', close);
    aside.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  }

  async function init() {
    const content = document.querySelector('.content');
    if (!content) return; // 仅内容页挂左侧栏
    if (!document.getElementById('codex-sidebar-style')) {
      const st = document.createElement('style');
      st.id = 'codex-sidebar-style'; st.textContent = CSS;
      document.head.appendChild(st);
    }
    const aside = buildLayout();
    const [tree, idx] = await Promise.all([loadJSON(TREE_URL), loadJSON(INDEX_URL)]);
    renderSearch(aside, idx);
    renderTree(aside, tree, currentKey());
    renderToc(aside);
    setupMobile(aside);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
