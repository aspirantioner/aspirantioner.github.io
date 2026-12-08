# aspirantioner.github.io

个人主页，一页纸。排版照着 [cominclip.github.io](https://cominclip.github.io/) 那类学术主页做：
Palatino 衬线、820px 居中单栏、姓名居中、各节标题带细横线。静态页面，没有构建步骤。

```
index.html        页面结构和全部文字（中英两份，写在 data-zh / data-en 上）
assets/site.css   样式
assets/site.js    中英切换、深浅色切换
```

本地预览：

```bash
python3 -m http.server 8801    # 然后打开 http://127.0.0.1:8801/
```

## 发布

推到 `main` 就会自动更新，一两分钟生效。

```bash
git add -A && git commit -m "..." && git push
```

Pages 已经开着（`aspirantioner.github.io` 这个仓库名会让 GitHub 自动用根域名）。

## 改文字

每段文字都有中英两份，写在同一个标签的 `data-zh` 和 `data-en` 上，JS 按当前语言取其中一份。
改文字两边都要改，否则切语言会看到旧内容。

取文字用的是 `innerHTML`，所以 `data-zh` / `data-en` 里可以写 `<b>` 之类的标签，加粗关键词就靠它。

## 待补

- **照片**：首页右侧留了位置，但还没有图。把一张接近方形的照片放到 `assets/photo.jpg`，再按 `index.html`
  里那段注释把 `<div class="pic">` 放回去。没有照片时文字占满整行，不会留空。
- **论文作者**：BubbleSketch 那条只写了标题、会议和代码链接，作者名单我不知道，没有编。按发表顺序补上、
  自己的名字加粗，然后删掉那行橙色提示；如果这篇不是你的，整节删掉。
- **仓库列表**：手写的 3 个加一个「全部 22 个」的链接。写的时候 GitHub API 匿名额度被这台机器的出口 IP
  用光了，没法自动拉全量列表。

## 几个决定

| 决定 | 选了 | 另一种做法 |
| --- | --- | --- |
| 版式 | 学术主页那套：衬线、单栏、细横线分节 | 卡片式布局——试过，和这类页面的气质不搭 |
| 内容范围 | 只写方法：题目怎么设计、流水线怎么跑、分数怎么看 | 写具体项目和分数——那些是公司内部的，不放在公开页面上 |
| 字体 | 系统里的 Palatino / Georgia / 宋体，没有外部请求 | 从 Google Fonts 拉——多一次外部请求，国内访问也慢 |
| 中英切换 | 两份文字都写在 HTML 里，JS 切换 | 两个页面或构建时生成——一页纸不值得 |
| 深色模式 | 跟随系统，可手动切，选择记在 localStorage | 只做浅色，和参考页面一样 |
