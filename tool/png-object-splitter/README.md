# PNG Object Splitter

A lightweight, browser-based PNG sprite sheet splitter. Automatically detect separate objects in transparent PNG images, refine crop boxes, and export individual game assets or a ZIP archive.

Built with vanilla JavaScript, HTML Canvas and JSZip. No backend, account, API key or image upload is required. All image processing takes place locally in the browser.

## Features

- Drag and drop transparent PNG images, or select a local file.
- Automatic object detection using eight-connected alpha components.
- Adjustable alpha threshold, minimum component area and merge distance.
- Crop-box editing: move boxes, resize corners, draw new boxes, combine selected boxes using Shift-click, delete and undo.
- Configurable transparent padding and consistent output dimensions, including custom width and height.
- Aspect-ratio-preserving scaling and optional upscaling.
- Live output previews, configurable filenames and individual PNG downloads.
- Bulk ZIP export using a bundled copy of JSZip 3.10.1.
- Built-in sample image for experimenting without uploading personal files.
- Responsive UI with Simplified Chinese labels.

## Run locally

Extract the project, open a terminal in its root and start a local static server:

```sh
python -m http.server 8000
```

Open http://localhost:8000 in a modern browser. A static HTTP server is required because the app uses ES modules; opening index.html directly as a file may be blocked by browser security rules.

Alternatively, use VS Code Live Server or any static hosting service. No npm install or build step is needed to run the included files.

## Deploy to GitHub Pages

1. Create a public GitHub repository, for example `png-object-splitter`.
2. Upload the contents of this project directory (including index.html) to the root of the main branch.
3. Open the repository's **Settings → Pages**.
4. Select deployment from a branch, then select `main` and `/ (root)`.
5. Save and wait for GitHub Pages to publish the site.

You can also deploy the root directory directly to Cloudflare Pages or another static host with no build command. The app uses relative asset paths so repository subpath hosting works.

## How to use

1. Drop a transparent PNG into the input area.
2. Review the detected crop boxes.
3. Adjust merge distance, transparency threshold or minimum area and click the re-detect button if needed.
4. Draw, move, resize, merge or delete boxes to refine the result.
5. Choose output padding, dimensions and filename prefix.
6. Save each PNG individually or export all to ZIP.

The output files preserve transparency. Output crops contain the original pixels inside each selected rectangle; they do not perform AI background removal or mask overlapping objects.

## Project structure

```text
index.html               Main UI
style.css                Responsive styles
app.js                   Canvas rendering, editor and export
detect.js                Connected-component detection and merging
jszip.min.js             Bundled browser JSZip dependency
THIRD_PARTY_LICENSES.txt Dependency license notices
tests/                   Detection and ZIP smoke tests
package.json             Local development test commands
LICENSE                  MIT project license
```

## Tests

With Node.js installed, run:

```sh
npm test
```

These tests verify connected components, distance merging, alpha threshold, area filtering and a ZIP round trip in a browser-like JavaScript environment. They do not replace an end-to-end browser interaction test.

## Known limitations

- The source image must have actual alpha transparency for automatic object detection. A flattened checkerboard or colored background will not be removed automatically.
- Nearby or overlapping sprites may merge into a single rectangle. Reduce the merge distance or manually adjust the boxes.
- Minimum area removes small disconnected components before distance merging; lower it if small sparkles or accessories are missing.
- Exported padding is transparent, not extra surrounding source pixels.
- Images are limited to 24 million pixels to reduce browser memory pressure. Large images and numerous output previews can still consume significant memory.

## License

The application code is released under the MIT license. The bundled JSZip dependency is used under its MIT license; see THIRD_PARTY_LICENSES.txt for dependency notices.

---

## 中文快速说明

这是一个纯前端 PNG 素材切割工具。将带透明背景的 Sprite Sheet 拖入网页，自动识别对象，手动调整裁切框，最后导出透明 PNG 或 ZIP。解压后可以直接部署到 GitHub Pages / Cloudflare Pages，不需要 Backend，也不需要安装 npm 依赖。
