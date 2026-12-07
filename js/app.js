/* 站点逻辑：hash 路由 + 主题切换 + 文章搜索 */
(function () {
  "use strict";

  const view = document.getElementById("view");
  const themeButton = document.getElementById("theme-toggle");
  const themeName = document.getElementById("theme-name");
  const navLinks = document.querySelectorAll(".site-nav a");

  const THEMES = ["dark", "light", "nord"];
  const posts = window.POSTS.slice().sort((a, b) => (a.date < b.date ? 1 : -1));

  /* ---------- 工具 ---------- */
  const formatDate = (iso) => iso.replaceAll("-", ".");
  const escapeHtml = (str) =>
    str.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  function readingTime(html) {
    const text = html.replace(/<[^>]+>/g, "");
    const minutes = Math.max(1, Math.round(text.length / 400));
    return minutes + " 分钟";
  }

  function postUrl(post) {
    return "#/post/" + post.slug;
  }

  function postMeta(post) {
    return `
      <div class="post-meta">
        <span>${formatDate(post.date)}</span>
        <span class="dot">·</span>
        <span>${readingTime(post.content)}</span>
      </div>`;
  }

  function tagList(tags) {
    return `<div class="tags">${tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>`;
  }

  function postCard(post) {
    return `
      <li>
        <a class="post-card" href="${postUrl(post)}">
          ${postMeta(post)}
          <h3>${escapeHtml(post.title)}</h3>
          <p>${escapeHtml(post.summary)}</p>
          ${tagList(post.tags)}
        </a>
      </li>`;
  }

  /* ---------- 视图 ---------- */
  function renderHome() {
    const recent = posts.slice(0, 3);
    view.innerHTML = `
      <section class="hero">
        <p class="eyebrow"><span class="prompt">~/keystrokes</span> $ cat about.txt</p>
        <h1 class="hero-title">慢慢打字，<br>认真思考。</h1>
        <p class="hero-sub">一个关于前端、工具与日常实践的个人博客。没有算法推荐，只有写完的文章。<span class="cursor" aria-hidden="true"></span></p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#/posts">阅读文章 →</a>
          <a class="btn btn-ghost" href="#/about">关于这个博客</a>
        </div>
      </section>

      <div class="section-head">
        <h2>Recent posts</h2>
        <a class="more" href="#/posts">全部文章 →</a>
      </div>
      <ul class="post-list">${recent.map(postCard).join("")}</ul>
    `;
  }

  function renderPosts() {
    view.innerHTML = `
      <section class="page-head">
        <p class="eyebrow"><span class="prompt">~/keystrokes</span> $ ls posts</p>
        <h1>全部文章</h1>
        <p>共 ${posts.length} 篇 · 写作频率随缘，内容随缘。</p>
      </section>
      <div class="search-wrap">
        <input class="search-input" id="post-search" type="search" placeholder="输入关键词筛选文章…" autocomplete="off" spellcheck="false" aria-label="搜索文章">
      </div>
      <ul class="post-list" id="post-list">${posts.map(postCard).join("")}</ul>
    `;

    const input = document.getElementById("post-search");
    const list = document.getElementById("post-list");

    const filter = () => {
      const keyword = input.value.trim().toLowerCase();
      const matched = posts.filter((post) =>
        (post.title + post.summary + post.tags.join(" ")).toLowerCase().includes(keyword)
      );
      list.innerHTML = matched.length
        ? matched.map(postCard).join("")
        : `<li class="empty">没有匹配的文章，换个关键词试试。</li>`;
    };

    input.addEventListener("input", filter);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && input.value) {
        event.stopPropagation();
        input.value = "";
        filter();
      }
    });
  }

  function renderPost(slug) {
    const index = posts.findIndex((post) => post.slug === slug);
    if (index === -1) {
      renderNotFound();
      return;
    }

    const post = posts[index];
    const newer = posts[index - 1];
    const older = posts[index + 1];

    view.innerHTML = `
      <article class="article">
        <a class="back-link" href="#/posts">← 返回文章列表</a>
        <h1>${escapeHtml(post.title)}</h1>
        <div class="article-meta">
          <span>${formatDate(post.date)}</span>
          <span class="dot">·</span>
          <span>${readingTime(post.content)}阅读</span>
          <span class="dot">·</span>
          ${post.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
        </div>
        <div class="article-body">${post.content}</div>
        <div class="article-foot">
          <span class="share">感谢阅读。有问题欢迎随时来聊。</span>
          <a class="back-link" href="#/" style="margin:0">回到首页 ↑</a>
        </div>
        <nav class="article-nav">
          ${newer ? `<a class="prev" href="${postUrl(newer)}"><small>较新一篇</small><span>${escapeHtml(newer.title)}</span></a>` : "<span></span>"}
          ${older ? `<a class="next" href="${postUrl(older)}"><small>较早一篇</small><span>${escapeHtml(older.title)}</span></a>` : "<span></span>"}
        </nav>
      </article>
    `;
  }

  function renderAbout() {
    view.innerHTML = `
      <section class="page-head">
        <p class="eyebrow"><span class="prompt">~/keystrokes</span> $ whoami</p>
        <h1>关于</h1>
      </section>
      <div class="about-prose">
        <p>你好，我是一个写前端的人，喜欢把复杂的东西拆小，也喜欢把小的东西做细。</p>
        <p>这个博客用来存放一些没地方放的想法：关于界面为什么这样设计、工具为什么好用、以及那些在工作中反复验证过的小结论。</p>
        <p>它刻意做得很轻——没有统计、没有评论、没有推送。如果你想找我，邮件是最好的方式。</p>
        <p>博客的样子参考了 Monkeytype：深色背景、等宽字体、一个强调色。安静，专注，只留下文字。</p>
      </div>
      <div class="about-grid">
        <div class="about-card">
          <h3>现在在做什么</h3>
          <p>做前端界面，研究排版与交互细节，偶尔写点小工具自用。</p>
        </div>
        <div class="about-card">
          <h3>常用工具</h3>
          <p>VS Code、Figma、纯 HTML/CSS/JS，以及一个用了很多年的文本编辑器。</p>
        </div>
        <div class="about-card">
          <h3>联系</h3>
          <p>hello@keystrokes.dev</p>
        </div>
        <div class="about-card">
          <h3>快捷键</h3>
          <p><kbd>esc</kbd> 回到首页，主题按钮可循环切换三套配色。</p>
        </div>
      </div>
    `;
  }

  function renderNotFound() {
    view.innerHTML = `
      <section class="page-head">
        <p class="eyebrow"><span class="prompt">~/keystrokes</span> $ cat missing.txt</p>
        <h1>404</h1>
        <p>这个页面不存在，可能被删了，也可能从来没写过。</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#/">回到首页</a>
        </div>
      </section>
    `;
  }

  /* ---------- 路由 ---------- */
  function currentRoute() {
    const hash = location.hash.replace(/^#/, "");
    const parts = hash.split("/").filter(Boolean);
    if (parts.length === 0) return { name: "home" };
    if (parts[0] === "posts") return { name: "posts" };
    if (parts[0] === "post" && parts[1]) return { name: "post", slug: decodeURIComponent(parts[1]) };
    if (parts[0] === "about") return { name: "about" };
    return { name: "notfound" };
  }

  function syncNav(routeName) {
    navLinks.forEach((link) => {
      const key = link.dataset.nav;
      const active = key === routeName || (key === "posts" && routeName === "post");
      link.classList.toggle("active", active);
    });
  }

  function render() {
    const route = currentRoute();
    if (route.name === "home") renderHome();
    else if (route.name === "posts") renderPosts();
    else if (route.name === "post") renderPost(route.slug);
    else if (route.name === "about") renderAbout();
    else renderNotFound();

    syncNav(route.name);
    document.title =
      route.name === "post"
        ? `${posts.find((post) => post.slug === route.slug)?.title || "文章"} — keystrokes`
        : { home: "keystrokes — 代码、工具与日常", posts: "文章 — keystrokes", about: "关于 — keystrokes" }[route.name] || "keystrokes";

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ---------- 主题 ---------- */
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeName.textContent = theme;
    localStorage.setItem("keystrokes-theme", theme);
  }

  const savedTheme = localStorage.getItem("keystrokes-theme");
  applyTheme(THEMES.includes(savedTheme) ? savedTheme : "dark");

  themeButton.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme;
    const next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
    applyTheme(next);
  });

  /* ---------- 键盘 ---------- */
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (document.activeElement && document.activeElement.classList.contains("search-input")) return;
    if (currentRoute().name !== "home") {
      location.hash = "#/";
    }
  });

  window.addEventListener("hashchange", render);
  render();
})();
