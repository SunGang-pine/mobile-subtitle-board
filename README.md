# 手机字幕牌

一个适合手机横屏展示的字幕牌小应用。可以输入大字字幕、滚动展示、切换场景方案，并支持演示模式、全屏展示和基础 PWA 安装能力。

## 功能

- 字幕展示：横向滚动、纵向滚动、固定、闪烁
- 场景方案：接人、应援、直播、门店
- 样式配置：字号、速度、字距、字体、字重、颜色、主题预设
- 字幕队列：加入队列、上一条、下一条、清空
- 手机操作：演示模式下左右滑切换字幕，上下滑调整字号
- 配置能力：恢复初始配置、导入配置、导出配置、复制分享链接
- PWA 支持：`manifest.webmanifest` 和 `service-worker.js`

## 本地运行

直接打开 `index.html` 可以使用基础功能。推荐用本地 HTTP 服务运行，PWA 和 Service Worker 相关能力会更接近真实环境。

```bash
python -m http.server 8000
```

然后打开：

```text
http://127.0.0.1:8000/index.html
```

如果要在手机上预览，保证手机和电脑在同一局域网，用电脑的局域网 IP 访问，例如：

```text
http://电脑局域网IP:8000/index.html
```

## 文件结构

```text
mobile-subtitle-board/
  index.html
  styles.css
  script.js
  manifest.webmanifest
  service-worker.js
  icon.svg
```

## 开发检查

```bash
node --check script.js
node --check service-worker.js
```
