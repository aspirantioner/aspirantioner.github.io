# aspirantioner.github.io

个人介绍页，一页纸：我是谁、在做什么、公开仓库、联系方式。静态页面，没有构建步骤，改完直接推。

```
index.html        页面结构和全部文字（中英两份，写在 data-zh / data-en 上）
assets/site.css   样式
assets/site.js    中英切换、深浅色切换、导航高亮
```

本地预览：

```bash
python3 -m http.server 8801    # 然后打开 http://127.0.0.1:8801/
```

## 发布到 GitHub Pages

仓库名必须是 `aspirantioner.github.io`，Pages 才会用根域名。

```bash
git remote add origin git@github.com:aspirantioner/aspirantioner.github.io.git
git push -u origin main
```

推完到仓库的 Settings → Pages，Source 选 `Deploy from a branch`，分支 `main`、目录 `/ (root)`。
一两分钟后 https://aspirantioner.github.io/ 就能打开。

## 改文字

每段文字都有中英两份，写在同一个标签的 `data-zh` 和 `data-en` 上，JS 按当前语言取其中一份。
改文字就改这两个属性，两边都要改，否则切语言会看到旧内容。

加一段新文字时别在 `data-zh` / `data-en` 的元素里嵌套标签：切换语言用的是 `textContent`，嵌套的标签会被覆盖掉。

## 待补

- **联系方式**：除了 GitHub 都没有。邮箱这类信息我不知道，没有编。在 `index.html` 的 `#contact` 一节照 GitHub 那行加。
- **名字**：页面上写的是「李金峰 / Jinfeng Li」。不想用真名就改 `index.html` 里 `<h1>` 的两个属性。
- **仓库列表**：手写的 4 个加一个「全部 22 个」的链接。写的时候 GitHub API 匿名额度被这台机器的出口 IP 用光了，没法自动拉全量列表。想换成自动的，用 `https://api.github.com/users/aspirantioner/repos` 在本地生成一次再贴进来，别让页面在运行时去请求（访客多了会被限流，断网也打不开）。

## 几个决定

| 决定 | 选了 | 另一种做法 |
| --- | --- | --- |
| 内容范围 | 只写方法：题目怎么设计、流水线怎么跑、分数怎么看 | 写具体项目和分数——那些是公司内部的，不放在公开页面上 |
| 字体 | 系统字体栈，有 Inter 就用 Inter | 从 Google Fonts 拉——会多一次外部请求，国内访问也慢 |
| 中英切换 | 两份文字都写在 HTML 里，JS 切换 | 两个页面或构建时生成——一页纸不值得 |
| 深色模式 | 跟随系统，可手动切，选择记在 localStorage | 只做浅色 |
| 没有访问统计、没有导览 | 一页纸，滚动就看完了 | 加统计脚本和引导——对这个页面是多余的 |
