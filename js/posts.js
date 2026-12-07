/* 文章数据：按日期倒序展示，内容为静态 HTML 片段 */
window.POSTS = [
  {
    slug: "less-on-the-screen",
    title: "给博客做减法",
    date: "2026-12-03",
    tags: ["设计", "随笔"],
    summary: "删掉侧边栏、阅读进度条和一堆装饰之后，这个页面只剩下文字。留下来的每一样东西，都得证明自己值得存在。",
    content: `
      <p>这个博客的第一版有侧边栏、阅读进度条、悬浮目录、渐变卡片和滚动动画。写完那天我很满意，第二天打开它，却只想赶紧关掉。</p>
      <p>问题不在某一个组件，而在于所有东西同时开口说话。读者的注意力只够听一个人讲话，而我的页面有七个。</p>
      <h2>先删，再设计</h2>
      <p>第二次改版，我定了一条规则：删到页面不能正常使用为止，然后加回最后一件必需品。结果很意外——删掉的九成东西，删掉之后根本没人想念。</p>
      <ul>
        <li>侧边栏：文章列表本来就不长，分类用标签就够。</li>
        <li>阅读进度条：两千字的文章，读者知道自己在哪。</li>
        <li>装饰性插画：和文字没关系，只是在抢空间。</li>
      </ul>
      <p>留下的是：标题、日期、正文、关于页，以及一个可以切换主题的小按钮。就这些。</p>
      <h2>留白不是空的</h2>
      <p>极简不是把东西藏起来，而是让剩下的东西有呼吸的地方。行高从 1.6 调到 1.95，段间距放大，正文宽度压到 720px 以内，阅读的节奏立刻就慢了下来。</p>
      <blockquote>好的界面不是让你注意到界面，而是让你忘掉界面。</blockquote>
      <p>这句话被说烂了，但每次做减法的时候，它都依然好用。</p>
      <h2>少，但不要瘦</h2>
      <p>减法不等于偷懒。字体、颜色、间距，这些看不见的细节反而需要更精确的控制。把强调色限制在一个，把圆角统一成一套，把阴影减到几乎看不见——页面变得安静，细节才开始被看见。</p>
      <p>现在的它看起来像什么都没做。这正是我想要的。</p>
    `
  },
  {
    slug: "css-variable-themes",
    title: "用 CSS 变量搭一套会呼吸的主题系统",
    date: "2026-11-21",
    tags: ["CSS", "前端"],
    summary: "只需要十几个变量、一个 data-theme 属性和三行 JS，就能做出顺滑切换、还能记住选择的主题。",
    content: `
      <p>主题切换最常见的做法是写三套样式表，然后在 JS 里替换 link。能跑，但切换瞬间会闪一下白屏——新样式加载完成之前，页面是裸的。</p>
      <p>更轻的办法：只用 CSS 变量，把所有颜色收进几个 token 里。</p>
      <h2>先定义 token</h2>
      <p>不要直接写颜色值，先抽象出语义。背景、正文、次要文字、强调色、边框，这五个基本就够用一整站。</p>
      <pre><code>:root,
[data-theme="dark"] {
  --bg: #323437;
  --text: #d1d0c5;
  --sub: #646669;
  --accent: #e2b714;
  --border: #444549;
}

[data-theme="light"] {
  --bg: #e2e2e2;
  --text: #4b4b4b;
  --sub: #8c8c8a;
  --accent: #c99e00;
  --border: #cbcbc9;
}</code></pre>
      <p>组件里只引用变量，不出现任何十六进制色值。这样新增一套主题，只是多写一段变量声明。</p>
      <h2>切换与记忆</h2>
      <p>把主题名写在 html 的 data-theme 上，切换时改属性即可。再存进 localStorage，刷新后恢复。</p>
      <pre><code>const themes = ["dark", "light", "nord"];
const saved = localStorage.getItem("theme");
document.documentElement.dataset.theme = saved || "dark";

function nextTheme() {
  const current = document.documentElement.dataset.theme;
  const index = (themes.indexOf(current) + 1) % themes.length;
  const theme = themes[index];
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("theme", theme);
}</code></pre>
      <h2>别让它跳变</h2>
      <p>最后加一行 transition，切换时颜色是渐变过去的，而不是瞬间闪断。只过渡颜色和背景，别对 <code>all</code> 下手，否则布局属性也会被拖进来。</p>
      <pre><code>body {
  transition: background-color .25s ease, color .25s ease;
}</code></pre>
      <p>整套系统不到一百行，没有依赖，也不用担心新主题的样式表加载失败。它甚至能在断网时正常工作。</p>
    `
  },
  {
    slug: "what-typing-taught-me",
    title: "打字练习教会我的事",
    date: "2026-11-08",
    tags: ["随笔", "工具"],
    summary: "三年、每天十几分钟、几千次测试之后，我发现打字练习真正训练的，不是手指，而是注意力。",
    content: `
      <p>最开始用打字网站，只是想把 WPM 刷高一点。后来数字涨得很慢，习惯却留了下来。每天打开，打十几次，关掉。像刷牙一样。</p>
      <h2>准确率比速度重要</h2>
      <p>追求速度的时候，错误率会悄悄爬上去，而修正错误的成本远高于稍微慢一点。把准确率守在 97% 以上，速度反而会自己跟上来。</p>
      <p>这个结论放在写代码上同样成立。急着敲完的函数，往往要用两倍的时间调试。</p>
      <h2>别盯着键盘</h2>
      <p>打字网站最残酷的一点是：你一看键盘，计时就停。它强迫你把视线留在屏幕上，相信肌肉记忆。</p>
      <p>工作中也一样。频繁切换窗口、查看文档、复制粘贴，看似在推进，其实一直在打断自己的思路。真正的专注，是允许自己一段时间内只做一件事。</p>
      <h2>短时高频，胜过周末突击</h2>
      <ul>
        <li>每天十五分钟，比周末练两小时有效得多。</li>
        <li>状态差的时候打慢一点，别硬冲记录。</li>
        <li>偶尔换一篇文本，避免只熟悉固定的词。</li>
      </ul>
      <p>这些经验没有一条是关于打字的。它们都是关于如何练习任何一件事。</p>
      <blockquote>你练习的方式，就是你做事的风格。</blockquote>
    `
  },
  {
    slug: "how-this-blog-was-built",
    title: "这个博客是怎么搭起来的",
    date: "2026-10-26",
    tags: ["前端", "随笔"],
    summary: "没有框架，没有构建步骤，三个文件，一个 hash 路由。以及为什么我决定不再给它加东西。",
    content: `
      <p>这个博客的全部代码就是三个文件：一个 HTML，一个 CSS，一个 JS。没有打包器，没有 node_modules，双击 index.html 就能打开。</p>
      <h2>为什么不用框架</h2>
      <p>博客的内容结构极其简单：列表、详情、关于。为这点需求引入路由、状态管理、构建管线，收益是负的。更重要的是，我希望五年后回来改一篇文章时，不需要先回忆当年用的是哪个版本的脚手架。</p>
      <p>原生 HTML 和 CSS 不会过时。这是我唯一敢做的长期投资。</p>
      <h2>hash 路由就够了</h2>
      <p>用 <code>#/posts</code> 这样的地址切换视图，不需要服务端配置，也不需要处理刷新 404。对静态托管来说，这是最省心的方案。</p>
      <pre><code>window.addEventListener("hashchange", render);

function render() {
  const hash = location.hash.replace(/^#/, "") || "/";
  const [route, param] = hash.split("/").filter(Boolean);
  // route: undefined | "posts" | "post" | "about"
}</code></pre>
      <h2>文章存在一个数组里</h2>
      <p>每篇文章是一个对象，正文是 HTML 字符串。听起来很原始，但改起来直观：打开文件，找到那篇，改字，保存。没有数据库，没有后台，没有任何需要维护的服务。</p>
      <h2>不会再加功能了</h2>
      <p>我给自己定了条规矩：除非真的需要，否则不再添加任何东西。不装评论，不加统计，不接搜索服务。</p>
      <p>写博客的意义在于写。工具如果我花在工具上的时间超过了写作，那它就是失败的设计。</p>
    `
  }
];
