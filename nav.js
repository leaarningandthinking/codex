/**
 * Codex 中文文档站 - 统一导航栏（复用 play 的 nav.js 渲染模式）
 *
 * 用法:
 *   1. 在页面 <body> 顶部加: <div id="nav-mount"></div>
 *   2. 在页面底部加: <script src="nav.js" defer></script>
 *
 * 维护: 改菜单只改这一份文件；GitHub 星标数量: NAV_STARS 常量
 */
(function () {
  'use strict';

  const NAV_STARS = 'Codex';
  const GITHUB_URL = 'https://github.com/openai/codex';

  // 主菜单项 (key 用于 active 高亮匹配当前文件名)
  const MAIN_LINKS = [
    { key: 'index',     href: '/index.html',     label: '首页' },
    { key: 'start',     href: '/start.html',     label: '🚀 快速上手' },
    { key: 'office',    href: '/office.html',    label: '💼 办公实战' },
    { key: 'docs',      href: '/docs.html',      label: '📖 文档中心' },
  ];

  // "开发者" 下拉菜单项（CLI / IDE / Cloud）
  const DEV_LINKS = [
    { key: 'docs-cli',   href: '/docs-cli.html',      label: '⌨️ Codex CLI' },
    { key: 'docs-skills', href: '/docs-skills.html',  label: '⚡ 技能与插件' },
    { key: 'docs-models', href: '/docs-models.html',  label: '🧠 模型' },
    { key: 'docs-pricing', href: '/docs-pricing.html', label: '💰 定价' },
  ];

  // 当前页面 key (基于 URL 文件名)
  function currentKey() {
    const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    return file.replace(/\.html?$/, '') || 'index';
  }

  // ── CSS ─────────────────────────────────────────────────
  const CSS = `
    nav.codex-nav {
      position: sticky; top: 0; z-index: 100;
      background: rgba(248,249,251,.9);
      backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--border, #e6e7eb);
      transition: background .3s;
    }
    [data-theme="dark"] nav.codex-nav { background: rgba(15,17,23,.9); }
    .codex-nav .nav-inner {
      max-width: 1120px; margin: 0 auto; padding: 0 20px;
      height: 60px; display: flex; align-items: center; gap: 16px;
    }
    .codex-nav .nav-logo {
      display: flex; align-items: center; gap: 8px;
      text-decoration: none; font-weight: 700; font-size: 16px;
      color: var(--text, #18181b); flex-shrink: 0;
    }
    .codex-nav .logo-icon {
      width: 32px; height: 32px;
      background: linear-gradient(135deg, #10a37f, #1fb6a8);
      border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 16px;
      color: #fff;
    }
    .codex-nav .logo-text { display: flex; flex-direction: column; line-height: 1.2; }
    .codex-nav .logo-name { font-size: 15px; font-weight: 700; }
    .codex-nav .logo-slogan { font-size: 10px; color: var(--accent, #10a37f); font-weight: 400; }
    .codex-nav .nav-links {
      display: flex; list-style: none; gap: 2px;
      margin: 0 0 0 auto; padding: 0;
    }
    .codex-nav .nav-links > li { position: relative; }
    .codex-nav .nav-links a, .codex-nav .nav-links .nav-trigger {
      display: block; padding: 5px 11px; border-radius: 8px;
      text-decoration: none; font-size: 13.5px; color: var(--text2, #4b5563);
      transition: background .15s, color .15s; white-space: nowrap;
      cursor: pointer; border: none; background: none; font-family: inherit;
    }
    .codex-nav .nav-links a:hover, .codex-nav .nav-links .nav-trigger:hover {
      background: var(--surface2, #f3f4f6); color: var(--text, #18181b);
    }
    .codex-nav .nav-links a.active, .codex-nav .nav-links .nav-trigger.active {
      color: var(--accent, #10a37f); font-weight: 500;
    }
    .codex-nav .nav-trigger::after {
      content: ''; width: 0; height: 0;
      border-left: 4px solid transparent; border-right: 4px solid transparent;
      border-top: 5px solid currentColor; margin-left: 4px; opacity: .5; display: inline-block;
    }
    .codex-nav .nav-dropdown { position: relative; }
    .codex-nav .nav-submenu {
      position: absolute; top: calc(100% + 8px); right: 0;
      min-width: 190px; background: var(--surface, #fff);
      border: 1px solid var(--border, #e6e7eb); border-radius: 10px;
      box-shadow: var(--shadow-md, 0 8px 24px rgba(0,0,0,.08));
      padding: 6px; display: none; flex-direction: column; gap: 2px;
    }
    .codex-nav .nav-dropdown.open .nav-submenu { display: flex; }
    .codex-nav .nav-submenu a { padding: 8px 12px !important; font-size: 13px; }
    .codex-nav .nav-right { display: flex; align-items: center; gap: 8px; margin-left: 4px; }
    .codex-nav .nav-github {
      display: flex; align-items: center; gap: 5px; padding: 5px 12px;
      background: var(--surface2, #f3f4f6); border: 1px solid var(--border, #e6e7eb);
      border-radius: 20px; font-size: 12px; font-weight: 600; color: var(--text2, #4b5563);
      text-decoration: none; transition: all .2s; white-space: nowrap;
    }
    .codex-nav .nav-github:hover { background: var(--accent, #10a37f); color: #fff; border-color: var(--accent, #10a37f); }
    .codex-nav .theme-btn {
      background: none; border: none; cursor: pointer; font-size: 14px;
      padding: 5px 8px; border-radius: 8px; transition: background .15s;
      color: var(--text2, #4b5563); font-family: inherit; min-width: 28px;
    }
    .codex-nav .theme-btn { font-size: 18px; }
    .codex-nav .theme-btn:hover { background: var(--surface2, #f3f4f6); }
    .codex-nav .hamburger {
      display: none; flex-direction: column; justify-content: center; align-items: center;
      gap: 5px; width: 36px; height: 36px; background: none; border: none;
      cursor: pointer; border-radius: 8px; padding: 6px;
    }
    .codex-nav .hamburger span {
      display: block; width: 18px; height: 2px; background: var(--text2, #4b5563);
      border-radius: 2px; transition: transform .25s, opacity .25s;
    }
    .codex-nav .hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
    .codex-nav .hamburger.open span:nth-child(2) { opacity: 0; }
    .codex-nav .hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

    .codex-nav-drawer-overlay {
      display: none; position: fixed; inset: 60px 0 0 0;
      background: rgba(0,0,0,.3); z-index: 150; opacity: 0; pointer-events: none; transition: opacity .25s;
    }
    .codex-nav-drawer-overlay.open { opacity: 1; pointer-events: auto; }
    .codex-nav-drawer {
      position: fixed; top: 60px; left: 0; right: 0; z-index: 160;
      background: var(--surface, #fff); border-bottom: 1px solid var(--border, #e6e7eb);
      padding: 16px; transform: translateY(-12px); opacity: 0; pointer-events: none;
      transition: transform .25s cubic-bezier(.4,0,.2,1), opacity .25s;
      box-shadow: var(--shadow-md, 0 8px 24px rgba(0,0,0,.08));
    }
    .codex-nav-drawer.open { transform: translateY(0); opacity: 1; pointer-events: auto; }
    .codex-nav-drawer .drawer-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }
    .codex-nav-drawer a {
      display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: var(--radius-sm, 8px);
      background: var(--surface2, #f3f4f6); text-decoration: none; color: var(--text, #18181b);
      font-size: 13px; font-weight: 500; transition: background .15s;
    }
    .codex-nav-drawer a:hover { background: var(--surface3, #e5e7eb); }
    .codex-nav-drawer .d-icon { width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0; }
    .codex-nav-drawer .d-label { line-height: 1.3; }
    .codex-nav-drawer .d-label small { display: block; font-size: 11px; color: var(--muted, #6b7280); font-weight: 400; }
    .codex-nav-drawer .drawer-section-title { font-size: 11px; color: var(--muted, #6b7280); text-transform: uppercase; letter-spacing: .5px; margin: 8px 4px 6px; font-weight: 600; }
    .codex-nav-drawer .drawer-actions { display: flex; gap: 8px; margin-top: 8px; }
    .codex-nav-drawer .drawer-actions a { flex: 1; padding: 10px; background: var(--surface2, #f3f4f6); border-radius: var(--radius-sm, 8px); text-decoration: none; color: var(--text2, #4b5563); font-size: 13px; font-weight: 500; text-align: center; transition: background .15s; }
    .codex-nav-drawer .drawer-actions a.primary { background: var(--accent, #10a37f); color: #fff; }

    @media (max-width: 900px) {
      .codex-nav .nav-links { display: none; }
      .codex-nav .hamburger { display: flex; }
      .codex-nav-drawer-overlay { display: block; }
      .codex-nav .logo-slogan { display: none; }
    }
    @media (max-width: 480px) {
      .codex-nav .nav-github { padding: 5px 8px; font-size: 11px; }
    }
  `;

  // ── HTML ────────────────────────────────────────────────
  function buildLinks(curKey) {
    const main = MAIN_LINKS.map(l => {
      const cls = l.key === curKey ? ' class="active"' : '';
      return `<li><a href="${l.href}"${cls}>${l.label}</a></li>`;
    }).join('');

    const isDev = DEV_LINKS.some(l => l.key === curKey);
    const subItems = DEV_LINKS.map(l => {
      const cls = l.key === curKey ? ' class="active"' : '';
      return `<a href="${l.href}"${cls}>${l.label}</a>`;
    }).join('');
    const triggerCls = 'nav-trigger' + (isDev ? ' active' : '');

    return main + `
      <li class="nav-dropdown" id="navDev">
        <button class="${triggerCls}" type="button" aria-expanded="false">开发者 ▾</button>
        <div class="nav-submenu">${subItems}</div>
      </li>`;
  }

  function buildNav(curKey) {
    return `
      <nav class="codex-nav">
        <div class="nav-inner">
          <a class="nav-logo" href="/index.html">
            <div class="logo-icon">⌘</div>
            <div class="logo-text">
              <span class="logo-name">Codex 中文文档站</span>
              <span class="logo-slogan">越用越懂你的 AI 编程智能体</span>
            </div>
          </a>
          <ul class="nav-links">${buildLinks(curKey)}</ul>
          <div class="nav-right">
            <a class="nav-github" href="${GITHUB_URL}" target="_blank" rel="noopener">⭐ 官方仓库</a>
            <button class="theme-btn" id="hnThemeBtn" type="button" title="切换主题">☀️</button>
            <button class="hamburger" id="hnHamburger" type="button" aria-label="菜单">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </nav>
      <div class="codex-nav-drawer-overlay" id="hnDrawerOverlay"></div>
      <div class="codex-nav-drawer" id="hnDrawer">
        <div class="drawer-grid">
          <a href="/index.html"><span class="d-icon" style="background:#e6f7f2">🏠</span><span class="d-label">首页<small>站点主页</small></span></a>
          <a href="/start.html"><span class="d-icon" style="background:#e6f7f2">🚀</span><span class="d-label">快速上手<small>9 步入门</small></span></a>
          <a href="/office.html"><span class="d-icon" style="background:#ecfdf5">💼</span><span class="d-label">办公实战<small>8 个真实场景</small></span></a>
          <a href="/docs.html"><span class="d-icon" style="background:#eef2ff">📖</span><span class="d-label">文档中心<small>完整主题</small></span></a>
          <a href="/docs-cli.html"><span class="d-icon" style="background:#fff7ed">⌨️</span><span class="d-label">Codex CLI<small>终端工作流</small></span></a>
          <a href="${GITHUB_URL}" target="_blank" rel="noopener"><span class="d-icon" style="background:#e6f7f2">⭐</span><span class="d-label">官方仓库<small>openai/codex</small></span></a>
        </div>
      </div>`;
  }

  // ── 主题切换 ────────────────────────────────────────────
  function setupTheme() {
    const btn = document.getElementById('hnThemeBtn');
    if (!btn) return;
    const html = document.documentElement;
    const saved = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', saved);
    btn.textContent = saved === 'dark' ? '☀️' : '🌙';
    btn.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      btn.textContent = next === 'dark' ? '☀️' : '🌙';
    });
  }

  // ── 移动端汉堡菜单 ─────────────────────────────────────
  function setupHamburger() {
    const ham = document.getElementById('hnHamburger');
    const drawer = document.getElementById('hnDrawer');
    const overlay = document.getElementById('hnDrawerOverlay');
    if (!ham || !drawer || !overlay) return;
    function close() {
      ham.classList.remove('open');
      drawer.classList.remove('open');
      overlay.classList.remove('open');
    }
    ham.addEventListener('click', () => {
      const isOpen = ham.classList.toggle('open');
      drawer.classList.toggle('open', isOpen);
      overlay.classList.toggle('open', isOpen);
    });
    overlay.addEventListener('click', close);
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  }

  // ── "开发者" 下拉菜单 ────────────────────────────────────
  function setupDropdown() {
    const wrap = document.getElementById('navDev');
    if (!wrap) return;
    const trigger = wrap.querySelector('.nav-trigger');
    trigger.addEventListener('click', e => {
      e.stopPropagation();
      const open = wrap.classList.toggle('open');
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', e => {
      if (!wrap.contains(e.target)) {
        wrap.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ── 入口 ───────────────────────────────────────────────
  function init() {
    const mount = document.getElementById('nav-mount');
    if (!mount) { console.warn('[nav.js] 没找到 #nav-mount'); return; }
    if (!document.getElementById('codex-nav-style')) {
      const style = document.createElement('style');
      style.id = 'codex-nav-style';
      style.textContent = CSS;
      document.head.appendChild(style);
    }
    mount.innerHTML = buildNav(currentKey());
    setupTheme();
    setupHamburger();
    setupDropdown();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
