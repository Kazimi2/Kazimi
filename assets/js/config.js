/* ============================================================
   Kazimi · 站点配置
   所有可替换的个人内容都集中在这里，改完刷新页面即可。
   ============================================================ */

window.SITE = {
  /* —— 基本信息 —— */
  name: "Kazimi",
  title: "Kazimi · 边界之外",
  role: "独立开发者",
  roleExtra: "设计爱好者",
  description: "在边界之外，构建安静的角落。写代码，也写一些没地方放的东西。",
  email: "hello@kazimi.top",
  domain: "www.kazimi.top",
  location: "Earth",
  status: "开放合作",
  avatar: "", // 例：assets/img/avatar.jpg，留空则显示字母 K

  /* —— 首屏小卡片 —— */
  motto: "“向内，或向深处。”",
  stats: [
    { value: "02", label: "开源基座" },
    { value: "14+", label: "灵感模块" },
    { value: "∞", label: "待写" }
  ],

  /* —— 社交链接（图标可选：github / mail / link / twitter / telegram / rss）—— */
  socials: [
    { label: "GitHub", href: "https://github.com/Kazimi2", icon: "github" },
    { label: "Email", href: "mailto:hello@kazimi.top", icon: "mail" },
    { label: "本站", href: "https://www.kazimi.top", icon: "link" }
  ],

  /* —— 项目 —— */
  projects: [
    {
      title: "Kazimi Blog",
      desc: "玻璃拟态个人博客。Next.js 15 + Prisma + SQLite，含文章、说说、相册、留言板与后台管理。",
      tags: ["Next.js", "TypeScript", "Glass"],
      stack: "Next.js · Prisma · SQLite",
      href: "https://github.com/Kazimi2/Kazimi"
    },
    {
      title: "Internal Beyond",
      desc: "离线运行的单文件个人站。像素房间、AI 对话、日记与信件，所有数据留在本地。",
      tags: ["单文件", "本地优先", "AI"],
      stack: "HTML · IndexedDB · No Backend",
      href: "https://github.com/Sui-IB/InternalBeyond"
    },
    {
      title: "边界之外 · 本站",
      desc: "取两种气质拼成的静态个人主页：零依赖、无需构建、Internal / Infernal 双主题。",
      tags: ["Static", "CSS", "Vanilla JS"],
      stack: "HTML · CSS · JS",
      href: "https://github.com/Kazimi2/Kazimi"
    }
  ],

  /* —— 文字（把 href 换成真实文章链接）—— */
  posts: [
    {
      date: "2026.11",
      title: "把两个开源项目拼成一个自己的空间",
      href: "#"
    },
    {
      date: "2026.10",
      title: "关于玻璃拟态：让界面安静下来的几种做法",
      href: "#"
    },
    {
      date: "2026.09",
      title: "向内，或向深处 —— 一次重做个人主页的记录",
      href: "#"
    }
  ],

  /* —— 联系区附加链接 —— */
  contactLinks: [
    { label: "GitHub", href: "https://github.com/Kazimi2", icon: "github" },
    { label: "发邮件", href: "mailto:hello@kazimi.top", icon: "mail" },
    { label: "订阅更新", href: "#", icon: "rss" }
  ]
};
