# TantanTan

TantanTan 的个人博客，记录科研论文阅读和 CTF 学习笔记。

## 发表论文

在 `_data/publications.yml` 中添加条目即可同时更新首页和 `/publications/`。按在线发表日期倒序展示，`doi` 只填 DOI 编号。插图放在 `assets/` 下。引用链接指向 Crossref，本站不另外存储真实作者名单。

## 写一篇文章

在 `content/posts/` 中新建 Markdown 文件，并添加以下头信息：

```yaml
---
title: "文章标题"
description: "一句话摘要"
date: "2026-09-01"
category: "crypto"
track: "ctf"
tags: ["CTF", "Crypto"]
readingTime: "6 分钟"
featured: false
accent: "violet"
---
```

`track` 用来决定文章方向：论文阅读填写 `research`，CTF 笔记填写 `ctf`。

`category` 使用以下固定值：

- 论文阅读：`natural-science`（自然科学）、`social-science`（社会科学）
- CTF 笔记：`web`、`pwn`、`reverse`、`crypto`、`misc`、`ai`

文章图片放在 `public/images/posts/`，Markdown 中使用下面的路径引用：

```markdown
![图片说明](/images/posts/图片文件名.png)
```

首页「最近更新」按日期显示最近 5 篇文章。「学习笔记」收录论文和 CTF 文章，按方向筛选。可以在文章头信息中添加 `cover: "/images/posts/图片文件名.png"` 设置列表配图，未设置时会使用默认插图。

## 阅读与归档

归档按文章的 `date` 自动分成年、月，支持栏目筛选和标题、摘要、标签、分类搜索。没有匹配文章的年月分组不会显示。

文章正文里的 `## 二级标题` 和 `### 三级标题` 会自动生成章节目录。宽屏显示在右侧，小屏显示为正文前可展开的目录；不需要手工维护。

## 发布文章

写完文章后手动提交到 GitHub。GitHub Actions 会自动构建并更新 GitHub Pages；本地 CTF 原始附件不会进入公开仓库。

## 设计与资源

首页简介下方的小鱼可以点击或按回车键让它跃出水面，点击页面空白处会泛起涟漪。两侧的字符鲸鱼只在宽屏显示。动画在浏览器中运行，遵循系统的减少动态效果设置。实现见 [ocean.js](assets/js/ocean.js)。

页面布局和字符鲸鱼的设计参考了 [Rongsheng Wang 的个人主页](https://github.com/w-r-s/w-r-s.github.io)。首页头像为原创生成插画，可以用自己的方形 WebP 图片替换 `assets/portrait.webp`，同时在 `index.md` 中更新替代文字。英文使用本地 Outfit 字体，许可见 [SIL OFL](assets/fonts/Outfit-OFL.txt)。
