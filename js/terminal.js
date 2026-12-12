(() => {
  const quotes = [
    "代码是写给人看的，顺便能在机器上运行。 — Harold Abelson",
    "任何足够先进的技术，都与魔法无异。 — Arthur C. Clarke",
    "Stay hungry, stay foolish. — Steve Jobs",
    "简单是可靠的先决条件。 — Edsger Dijkstra",
    "编程是理解的艺术。 — Kristen Nygaard",
    "Talk is cheap. Show me the code. — Linus Torvalds",
    "世界是你的，也是我的，但归根结底是代码的。",
    "要么写值得读的代码，要么做值得写代码的事。",
    "别慌，都是字节而已。",
    "计算机没什么用，它们只能给你答案。 — Pablo Picasso",
    "软件就像熵：难以把握，没有重量，服从热力学第二定律。 — Norman Augustine",
    "调试的难度是写代码的两倍。如果你尽可能聪明地写，那你怎么调试呢？ — Brian Kernighan",
    "程序员是把咖啡变成代码的机器。",
    "不要重复造轮子，除非你想学怎么造轮子。",
    "Bug 不是失败，是未完成的特性。",
    "一开始总是很难，然后就不可能了，然后就完成了。",
    "优秀的代码本身就是最好的文档。 — Steve McConnell",
    "程序必须是为了让人阅读而写的，只是顺便给机器执行。 — Abelson & Sussman",
    "衡量代码质量的唯一标准是每分钟 WTF 次数。 — Robert C. Martin",
    "如果你觉得简单，说明你还没想清楚。",
    "软件工程的目标不是消除复杂性，而是控制复杂性。",
    "代码就像一个笑话，如果必须解释，那就是个烂笑话。",
    "程序员的三大美德：懒惰、急躁、傲慢。 — Larry Wall",
    "永远不要相信客户端传来的数据。",
    "最好的代码就是不用写的代码。",
    // --- 文学 ---
    "书籍是一种便携式的魔法。",
    "你杀不死一个不死的坏东西。",
    "每个人都将找到自己该走的路。",
    "音乐是思想着的声音。",
    "世界是荒诞的，但我们要活下去。",
    "在隆冬，我终于知道，我身上有一个不可战胜的夏天。",
    "一个人可以被毁灭，但不能被打败。",
    "如果你在年轻时去过巴黎，巴黎将永远跟着你。",
    "某天早晨，格里高尔从不安的梦中醒来，发现自己变成了一只巨大的甲虫。",
    "一本书必须是一把劈开我们内心冰封大海的斧子。",
    "一个人有两个生命，第二个从意识到自己只有一次生命时开始。",
    "谁控制了过去，谁就控制了未来。",
    "想欲予阮,出外的人,飞向一个繁华世界.一站一站过过停停,男儿的天外天",
    "想欲予阮,思念的人,看着阮的苦恋心情.一步一步摇摇摆摆,故乡的田边",
    // --- 推理 ---
    "真相很少是纯粹的，也绝不简单。",
    "不可能的事不可能发生，所以不可能的事反而更可能。",
    "每个凶手都可能是某人的旧相识。",
    "如果排除所有不可能，剩下的即使再不可思议，那也是真相。",
    "犯罪没有好坏之分，只有聪明和愚蠢之分。",
    "世上有两样东西不可直视，一是太阳，二是人心。",
    "所谓活着并不是单纯的呼吸，而是在这个世界上留下痕迹。",
    "人间椅子，是这个世界上最可怕的发明。",
    "恐怖不是被吓到，而是意识到某些东西正在悄然改变。",
    // --- 村上春树 ---
    "于是我们继续往前挣扎，像逆流中的扁舟，被浪头不断地向后推。",
    "迷失方向没关系，只要你在路上。",
    "凌晨四点醒来，发现海棠花未眠。",
    // --- 科幻 & 幽默 ---
    "时间是一种幻觉，午餐时间尤其如此。",
    "童话不是告诉孩子龙存在，而是告诉孩子龙可以被击败。",
    "给岁月以文明，而不是给文明以岁月。",
    "活着本身就很荒谬。",
    "一切都很美，但没什么是真实的。",
    "我们都是自己故事里的英雄，而英雄总要是死的",
    // --- Fitzgerald ---
    "So we beat on, boats against the current, borne back ceaselessly into the past. — F. Scott Fitzgerald, The Great Gatsby",
    // --- Stephen King ---
    "The man in black fled across the desert, and the gunslinger followed. — Stephen King, The Gunslinger",
    "The trestle upstream is gone, but the river is still around. So am I. — Stephen King, The Body",
    // --- Baudelaire : Une Charogne ---
    "Rappelez-vous l'objet que nous vîmes, mon âme, / Ce beau matin d'été si doux… — Baudelaire",
    "Le soleil rayonnait sur cette pourriture, / Comme afin de la cuire à point… — Baudelaire",
    "Et le ciel regardait la carcasse superbe / Comme une fleur s'épanouir. — Baudelaire",
    "Les formes s'effaçaient et n'étaient plus qu'un rêve, / Une ébauche lente à venir… — Baudelaire, Une Charogne",
    "Et pourtant vous serez semblable à cette ordure, / À cette horrible infection, / Étoile de mes yeux, soleil de ma nature, / Vous, mon ange et ma passion ! — Baudelaire",
    "Alors, ô ma beauté, dites à la vermine / Qui vous mangera de baisers / Que j'ai gardé la forme et l'essence divine / De mes amours décomposés ! — Baudelaire, Une Charogne"
  ];

  const get = id => document.getElementById(id);
  const form = get('terminal-form');
  if (!form) return;
  const input = get('terminal-input');
  const result = get('terminal-result');
  const body = get('quote-body');
  const toggle = get('quote-toggle');
  const history = [], recent = [];
  let cursor = 0, draft = '', timer, index, revision = 0;

  function collapse(value) {
    body.hidden = value;
    toggle.setAttribute('aria-expanded', String(!value));
    toggle.setAttribute('aria-label', value ? '展开终端' : '收起终端');
    try { localStorage.setItem('quote-collapsed', String(value)); } catch {}
  }
  function reset() {
    revision++;
    clearTimeout(timer);
    result.removeAttribute('aria-busy');
    result.replaceChildren();
    result.scrollTop = 0;
  }
  function quote() {
    const choices = quotes.filter(q => !recent.includes(q));
    const text = choices[Math.floor(Math.random() * choices.length)];
    recent.push(text);
    if (recent.length > 5) recent.shift();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      result.textContent = text;
      return;
    }
    result.setAttribute('aria-busy', 'true');
    let i = 0;
    function type() {
      result.textContent = text.slice(0, ++i);
      if (i < text.length) timer = setTimeout(type, Math.min(32, 1600 / text.length));
      else result.removeAttribute('aria-busy');
    }
    type();
  }

  const commands = {
    help: '查看帮助', ls: '最新文章', 'search 关键词': '搜索文章', random: '随机读一篇',
    quote: '换一句', theme: '切换明暗', about: '关于作者', clear: '清空输出'
  };
  function help() {
    const list = document.createElement('div');
    list.className = 'command-list';
    for (const [cmd, description] of Object.entries(commands)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.command = cmd.split(' ')[0];
      const key = document.createElement('b');
      key.textContent = cmd;
      button.append(key,description);
      list.append(button);
    }
    result.append(list);
  }
  async function articles(query) {
    const current = revision;
    result.textContent = '正在查找文章…';
    try {
      if (!index) index = fetch('/search.json').then(r => {
        if (!r.ok) throw new Error();
        return r.json();
      }).catch(error => { index = null; throw error; });
      const posts = await index;
      if (revision !== current) return;
      const hits = posts.filter(p => [p.t,p.e,p.c].some(field =>
        field && field.toLowerCase().includes(query.toLowerCase())));
      result.textContent = hits.length ? '' : '没有匹配的文章，试试 search DSH';
      for (const post of hits.slice(0, 5)) {
        const link = document.createElement('a');
        link.href = post.u;
        link.textContent = post.t;
        result.append(link);
      }
      if (hits.length > 5) result.append('共 ' + hits.length + ' 篇，显示前 5 篇');
    } catch {
      if (revision === current) result.textContent = '文章索引加载失败，请稍后重试。';
    }
  }
  function run(line) {
    collapse(false);
    reset();
    const [word, ...args] = line.trim().split(/\s+/);
    const cmd = word.toLowerCase();
    if (line && history.at(-1) !== line) history.push(line);
    if (history.length > 40) history.shift();
    cursor = history.length;
    input.value = draft = '';
    switch (cmd) {
      case '': case 'help': help(); break;
      case 'ls': articles(''); break;
      case 'search':
        if (args.length) articles(args.join(' '));
        else {
          result.textContent = '输入关键词后按回车，例如 search DSH';
          input.value = 'search ';
          input.focus();
        }
        break;
      case 'random': window.randomPost(document.querySelector('[data-pool]')); break;
      case 'cat':
        if (args.join(' ') !== '/etc/motd') { result.textContent = '试试 cat /etc/motd'; break; }
        // The original terminal greeting.
      case 'quote': quote(); break;
      case 'theme':
        document.querySelector('[data-mode-toggle]').click();
        result.textContent = document.documentElement.classList.contains('dark') ? '已切换到深色' : '已切换到浅色';
        break;
      case 'about': location.assign('/about/'); break;
      case 'clear': break;
      default: result.textContent = '未知命令，输入 help 查看可用命令。';
    }
  }
  form.addEventListener('submit', event => { event.preventDefault(); run(input.value.trim()); });
  body.addEventListener('click', event => {
    const button = event.target.closest('[data-command]');
    if (button) run(button.dataset.command);
  });
  input.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Escape') { input.value = ''; cursor = history.length; input.blur(); }
    if (!['ArrowUp','ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    if (cursor === history.length) draft = input.value;
    cursor = Math.max(0, Math.min(history.length, cursor + (event.key === 'ArrowUp' ? -1 : 1)));
    input.value = history[cursor] ?? draft;
    input.setSelectionRange(input.value.length,input.value.length);
  });
  toggle.onclick = () => collapse(!body.hidden);
  get('quote-next').onclick = () => { collapse(false); reset(); quote(); };
  try { if (localStorage.getItem('quote-collapsed') === 'true') collapse(true); } catch {}
  quote();
})();
