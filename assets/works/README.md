# 作品文件

把真实样品放在这个文件夹，再在 `js/works.js` 里登记。

页面在列表为空时只显示占位，不会用假作品填充。

支持的形式：

- `image`：图文，`src` 指向 jpg / png / webp
- `video`：短视频，`src` 指向 mp4 / webm，可选 `poster`
- `copy`：文案，用 `textZh` / `textEn` 写正文
- `social`：账号运营样品，通常是一张截图或一张图

路径请用 `assets/works/文件名`，不要写网上随手保存、没有授权的图片。
