/* ============================================================
   Kazimi · 站点配置
   所有可替换的个人内容都集中在这里，改完刷新页面即可。
   ============================================================ */

window.SITE = {
  /* —— 基本信息 —— */
  name: "Kazimi",
  title: "Kazimi · 网页作品与应用",
  role: "独立开发者",
  roleExtra: "设计爱好者",
  description: "用 AI 做网页，也写电脑端和安卓端的小应用。这里放着能点开就看的作品，和能直接下载的安装包。",
  email: "hello@kazimi.cn",
  domain: "www.kazimi.cn",
  location: "Earth",
  status: "开放合作",
  avatar: "", // 例：assets/img/avatar.jpg，留空则显示字母 K

  /* —— 首屏小卡片 —— */
  motto: "“向内，或向深处。”",
  stats: [
    { value: "08", label: "网页作品" },
    { value: "02", label: "应用" },
    { value: "∞", label: "继续做" }
  ],

  /* —— 社交链接（图标可选：github / mail / link / twitter / telegram / rss）—— */
  socials: [
    { label: "GitHub", href: "https://github.com/Kazimi2", icon: "github" },
    { label: "Email", href: "mailto:hello@kazimi.cn", icon: "mail" },
    { label: "本站", href: "https://www.kazimi.cn", icon: "link" }
  ],

  /* —— 模块一：网页作品 ——
     site：卡片底部显示的来源域名
     code：需要验证码才打得开的作品（label + value）
     href：点开即访问的网页地址                                  */
  webWorks: [
    {
      title: "中国革命历史时间轴 · 初版",
      desc: "大学里第一个自己做的静态网页，思政课小组创新作业。把 1840–1949 的关键节点按时期整理成一条可翻阅的时间轴。",
      tags: ["静态网页", "历史时间轴", "小组作业"],
      site: "kazimi2.github.io",
      href: "https://kazimi2.github.io/the-work/"
    },
    {
      title: "中国革命历史时间轴 · 重做版",
      desc: "在初版之上重做的优化版：重新整理了版式、配色与信息层级，作为前一版的替代页面。",
      tags: ["优化版", "排版", "阅读体验"],
      site: "kazimi2.github.io",
      href: "https://kazimi2.github.io/Ourwork/"
    },
    {
      title: "心灵树洞",
      desc: "第一个可以留言的网页：匿名写下心情，留言落在 Supabase 的免费数据库里。项目访问少时会休眠，偶尔会打不开。",
      tags: ["留言", "Supabase", "匿名"],
      site: "kazimi2.github.io",
      href: "https://kazimi2.github.io/psychological/"
    },
    {
      title: "心理解压游戏合集",
      desc: "一整套页游式的小游戏：打砖块、涂鸦板、迷宫、华容道、魔方、俄罗斯方块。手机端还有 Bug，建议在电脑上玩。",
      tags: ["页游", "小游戏", "Canvas"],
      site: "kazimi2.github.io",
      href: "https://kazimi2.github.io/lianxi/"
    },
    {
      title: "心理解压游戏合集 · Netlify 版",
      desc: "把同一个仓库接到 Netlify 上部署的版本，和 GitHub Pages 那套是同一份游戏，多一个访问入口。",
      tags: ["Netlify", "备用入口", "部署"],
      site: "lianxib.netlify.app",
      href: "https://lianxib.netlify.app/"
    },
    {
      title: "包公抛砚 · 在线版",
      desc: "用 Godot 和免费素材做的小游戏，艺术课的结课作业。网页端可以直接试玩，Windows 免安装版放在下面的「应用」里。",
      tags: ["Godot", "小游戏", "Web 导出"],
      site: "kazimi2.github.io",
      href: "https://kazimi2.github.io/wangye/"
    },
    {
      title: "儒家十德目人格测试",
      desc: "按儒家「十德目」设计的人格测试网页，做完会给出对应的德目倾向。托管在临时文件服务上，需要验证码。",
      tags: ["人格测试", "儒家", "问卷"],
      site: "dkfile.istester.com",
      href: "https://dkfile.istester.com/kazimi/shidemuzhenghe.html",
      code: { label: "验证码", value: "DKF-ZONT-69ZC" }
    },
    {
      title: "道家七善人格测试",
      desc: "按道家「七善」设计的人格测试网页，和十德目那套并列做的一组。托管在临时文件服务上，同样需要验证码。",
      tags: ["人格测试", "道家", "问卷"],
      site: "dkfile.istester.com",
      href: "https://dkfile.istester.com/kazimi/qishanceshi.html",
      code: { label: "验证码", value: "DKF-KSHT-AVZG" }
    }
  ],

  /* —— 模块二：应用 ——
     download：安装包地址。APK 随站点放在 assets/downloads/ 下；
     exe 有 208 MB，超过 GitHub 单文件 100 MB 限制，放在仓库 Release（v1.0.0）里走直链。
     trial：可选的在线试玩 / 说明入口
     hint：下载入口下方的小字提示                                */
  apps: [
    {
      name: "包公抛砚",
      platform: "Windows",
      desc: "用 Godot + 免费素材做的小游戏，艺术课程结课作业。pck 已内嵌进 exe，免安装，双击就能玩。",
      tags: ["Godot", "单机小游戏", "免安装"],
      meta: [
        { label: "平台", value: "Windows 10 / 11" },
        { label: "版本", value: "v1.0.0" },
        { label: "大小", value: "208 MB" }
      ],
      download: { label: "下载 Windows 版", href: "https://github.com/Kazimi2/Kazimi/releases/download/v1.0.0/baogong-paoyan-windows.exe" },
      trial: { label: "先在线试玩", href: "https://kazimi2.github.io/wangye/" },
      hint: "首次运行若被系统拦下，选择“更多信息 → 仍要运行”。"
    },
    {
      name: "简记 SimpleNote",
      platform: "Android",
      desc: "用 AI 在 Android Studio 里做的本地应用：备忘录、待办（可设提醒）、课表、日历四件事放在一起，数据只留在自己手机里，也能导出备份。",
      tags: ["备忘录", "待办", "课表"],
      meta: [
        { label: "平台", value: "Android 8.0+" },
        { label: "版本", value: "v2.7 · debug" },
        { label: "大小", value: "19 MB" }
      ],
      download: { label: "下载 APK", href: "assets/downloads/jianji-simplenote-android.apk" },
      hint: "安装前需要在手机设置里允许“安装未知来源应用”；这是 debug 构建，未经应用商店签名。"
    }
  ],

  /* —— 联系区附加链接 —— */
  contactLinks: [
    { label: "GitHub", href: "https://github.com/Kazimi2", icon: "github" },
    { label: "发邮件", href: "mailto:hello@kazimi.cn", icon: "mail" },
    { label: "下载应用", href: "#apps", icon: "link" }
  ]
};
