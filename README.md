# CRT-Green

一款受 CRT 绿色荧光终端和复古 DOS 界面启发的 Hexo 主题。

## 预览

整个站点以黑底绿字的荧光终端风格呈现，带有扫描线、屏幕暗角和荧光辉光效果——仿佛凝视一台老式单色显示器。

## 特性

- CRT 显示效果：扫描线、屏幕暗角、荧光辉光
- 复古 DOS 风格界面：`C:\>` 命令提示符、`[MENU]` 导航、`SYSTEM: ONLINE` 页脚
- 开机动画与光标闪烁效果
- 绿色荧光配色方案（VT323 + IBM Plex Mono 字体）
- 响应式布局，侧边栏可折叠
- 国际化支持：英文（默认）、中文（zh-CN）
- 内置侧边栏小工具：最新文章、分类、标签、归档
- 无障碍支持：焦点可见轮廓、`prefers-reduced-motion` 适配

## 安装

```bash
cd your-hexo-blog
git clone https://github.com/FireOnTheRoad/hexo-terminal-theme.git themes/crt-green
```

## 配置

在博客根目录 `_config.yml` 中启用主题：

```yaml
theme: crt-green
```

然后编辑 `themes/crt-green/_config.yml` 进行自定义：

```yaml
# 站点副标题
subtitle: "SYSTEM READY_"

# 导航菜单
menu:
  Home: /
  Archives: /archives
  About: /about

# 侧边栏位置：left | right
sidebar: right

# 侧边栏小工具
widgets:
  - recent_posts
  - category
  - tag
  - archive

# CRT 特效
crt:
  scanlines: true
  glow: true
  flicker: true
  typing_effect: true
  boot_animation: true

# 社交链接
social:
  github: "https://github.com/your-username"

# 页脚文字
footer_text: 'C:\> TERMINAL v1.0'

# 站点图标
favicon: /favicon.png
```

## 文件结构

```
crt-green/
├── _config.yml          # 主题配置
├── languages/
│   ├── default.yml      # 英文
│   └── zh-CN.yml        # 中文
├── layout/
│   ├── layout.ejs       # 主布局
│   ├── index.ejs        # 首页
│   ├── post.ejs         # 文章页
│   ├── page.ejs         # 自定义页面
│   ├── archive.ejs      # 归档页
│   ├── category.ejs     # 分类页
│   ├── tag.ejs          # 标签页
│   ├── _partial/        # 局部模板
│   │   ├── head.ejs
│   │   ├── header.ejs
│   │   ├── footer.ejs
│   │   ├── after-footer.ejs
│   │   ├── article.ejs
│   │   ├── archive.ejs
│   │   ├── sidebar.ejs
│   │   └── pagination.ejs
│   └── _widget/         # 侧边栏小工具
│       ├── recent_posts.ejs
│       ├── category.ejs
│       ├── tag.ejs
│       └── archive.ejs
└── source/
    ├── css/
    │   └── style.styl   # 主样式表（Stylus）
    └── js/
        └── terminal.js  # 悬停辉光与交互
```

## 许可证

MIT
