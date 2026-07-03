# Useless Desktop Studio

跨平台桌面客户端软件套件展示网站，基于 [Jekyll](https://jekyllrb.com/) 构建，托管于 [GitHub Pages](https://useless-desktop.github.io)。

## 技术栈

| 层面 | 技术 |
|------|------|
| 语言 | C++ 23 |
| UI 框架 | Qt 6.x |
| 构建 | CMake 3.20+ |
| 网站 | Jekyll 4.4 + Liquid 模板 |
| 样式 | SCSS (Liquid Glass 设计风格) |
| 部署 | GitHub Pages |

## 项目结构

```
useless-desktop.github.io/
├── _config.yml          # 站点配置、导航、技术栈数据
├── _layouts/            # Jekyll 布局模板
│   ├── default.html     # 全局布局（导航栏、页脚、SEO）
│   └── home.html        # 首页专用布局
├── _includes/           # 可复用组件
│   ├── header.html      # 导航栏 (Liquid Glass 风格)
│   ├── footer.html      # 页脚
│   └── icon.html        # SVG 图标集合
├── _sass/               # SCSS 样式
│   ├── _variables.scss  # 设计 Token
│   ├── _glass.scss      # 玻璃态 Mixin
│   ├── _theme.scss      # 浅色/深色主题 CSS 变量
│   ├── _components.scss # 组件样式
│   ├── _pages.scss      # 页面特定样式
│   └── _background.scss # 动画渐变背景
├── _products/           # ★ 产品数据（一个 .md = 一个产品）
├── _docs/               # ★ 文档数据（一个 .md = 一个文档入口）
├── assets/
│   └── js/main.js       # 交互脚本（主题切换、滚动展示）
├── index.html           # 首页
├── products.html        # 产品页
├── docs.html            # 文档页
├── about.html           # 关于页
└── README.md
```

## 数据驱动架构

产品和文档数据与 HTML 模板完全分离。页面通过 Jekyll Collections 和 Liquid `{% for %}` 循环自动渲染，添加新内容**无需修改任何模板文件**。

### 添加新产品

在 `_products/` 目录下新建一个 `.md` 文件，填写 frontmatter：

```yaml
---
name: 产品名称
icon: layers                          # 图标名 (见 _includes/icon.html)
category: 基础设施                    # 分类：基础设施 / UI 框架 / 客户端应用
tagline: 一句话简介
description: 详细描述。
features:
  - 特性一
  - 特性二
  - 特性三
tech: [C++, Qt6, CMake]              # 技术标签
order: 1                              # 排序（数字越小越靠前）
---
```

支持的产品分类会自动在文档页的架构图中按层级展示：

| 分类 | 架构层 |
|------|--------|
| 基础设施 | 基础设施层 |
| UI 框架 | UI 框架层 |
| 客户端应用 | 客户端应用层 |

### 添加新文档

在 `_docs/` 目录下新建一个 `.md` 文件，填写 frontmatter：

```yaml
---
name: 文档名称
icon: layers                          # 图标名
badge: 基础设施                       # 分类标签
description: 简要说明。
links:                                # 文档链接列表（纯文本，暂用占位）
  - 快速入门指南
  - API 参考文档
  - 架构设计文档
order: 1                              # 排序
---
```

可选的样式字段：

```yaml
icon_class: icon-warm                 # 图标颜色变体
badge_class: badge-warm               # 标签颜色变体
```

## 本地开发

### 前置条件

- Ruby 3.x
- Bundler

### 启动

```bash
cd useless-desktop.github.io
bundle install
jekyll serve
```

浏览器访问 `http://localhost:4000`，文件修改后自动刷新。

> **注意**：如果在 PowerShell 中启动遇到编码问题，使用：
> ```bash
> ruby -e "ENV.delete('ACC_PRODUCT_CONFIG_V3'); system('jekyll serve')"
> ```

### 构建

```bash
jekyll build
```

产出在 `_site/` 目录。

## 部署

推送到 `useless-desktop/useless-desktop.github.io` 仓库的 `main` 分支，GitHub Pages 自动构建部署。

> 本地 Gemfile 使用 `jekyll ~> 4.4` 开发；如需使用 `github-pages` gem 精确匹配 Pages 环境，替换 Gemfile 后重新 `bundle install`。

## 设计风格

Liquid Glass 是一种现代毛玻璃设计语言：

- `backdrop-filter: blur()` 半透明背景
- 动态渐变背景 + 浮动 blob 动画
- 圆角 Pill / 圆角卡片
- 多层阴影制造深度感
- 支持浅色 / 深色双主题，自动跟随系统偏好
- 响应式适配（640px / 768px / 1024px 断点）

---

内容由 [AI](https://www.codebuddy.cn) 生成
