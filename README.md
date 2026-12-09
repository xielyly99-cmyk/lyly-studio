# Lyly · 个人接单站

Lyly 的个人品牌网站，用来接内容创作和社媒代运营的单。它和 QianLi 手机维修工具的产品站是两个站点，这里不放产品目录。

默认中文，右上角可切换 English。

## 本地预览

在这个目录启动一个静态服务器：

```bash
python3 -m http.server 4173
```

浏览器打开 <http://localhost:4173>。

## 联系邮箱

咨询表单用 `mailto` 打开邮件草稿，不会经过后台。收件人是 `xiedafa1995@gmail.com`。

地址写在 `js/config.js`。`index.html` 里的可见地址、关闭 JavaScript 时的说明，以及备用链接的初始 `mailto:` 与它一致。

## 放入真实作品

作品区现在是空的，只留了四个占位：图文、短视频、文案、账号运营。没有虚构案例、客户或数据。

1. 把文件放进 `assets/works/`。
2. 按 `js/works.js` 顶部的注释，往 `window.WORKS` 里加条目。
3. 列表一旦有内容，占位会隐藏，只显示这些真实样品。

## 发布到 GitHub Pages

仓库根目录就是站点。在仓库 Settings → Pages 里选择要发布的分支，文件夹选 `/ (root)`。

相对路径可以直接用在用户站点或项目站点上。根目录有一个空的 `.nojekyll`，避免 GitHub Pages 用 Jekyll 处理文件。

## 文件

| 路径 | 作用 |
| --- | --- |
| `index.html` | 页面结构 |
| `css/styles.css` | 样式 |
| `js/config.js` | 联系邮箱 |
| `js/i18n.js` | 中英文案 |
| `js/works.js` | 作品列表 |
| `js/main.js` | 语言切换、表单、作品渲染 |
| `assets/favicon.svg` | 图标 |
| `assets/works/` | 真实样品文件 |

## English

Personal order site for Lyly: content creation and social media management. It is separate from the QianLi product catalog.

The order form opens a draft to `xiedafa1995@gmail.com` (`js/config.js`, also written in `index.html`). Add real samples by editing `js/works.js`. Do not publish invented clients, quotes, or results.
