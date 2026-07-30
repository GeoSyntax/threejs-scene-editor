# Three.js Scene Editor

基于 Three.js 与 Vue 3 的浏览器端三维场景编辑器。项目面向三维可视化场景搭建，提供模型导入、对象编辑、组件装配、场景预览和数据导出能力。

## 主要功能

- 多场景创建、切换、保存和删除
- GLB、FBX 模型的本地导入与远程加载
- 场景树选择、显示隐藏、重命名和删除
- 平移、旋转、缩放、撤销与重做
- 灯光、天空盒、环境贴图和渲染参数配置
- 可扩展的 Three.js 组件库与着色器效果
- 场景 JSON、GLB 和截图导出
- LocalStorage 与 IndexedDB 浏览器端持久化

## 技术栈

- Vue 3、Vue Router、Element Plus
- Three.js、WebGL、GLSL
- `three-edit-cores` 编辑器内核
- GSAP、Cannon ES、ECharts
- Vite、Less、pnpm

## 本地运行

需要 Node.js 20 或更高版本，并启用 pnpm。

```bash
pnpm install
pnpm dev
```

开发服务默认运行在 `http://localhost:3002`。

```bash
pnpm build
pnpm preview
```

生产构建输出到 `docs/`，可直接用于 GitHub Pages。

## Static assets

The interview build loads public models, textures, skyboxes, and media from
the companion [threejs-scene-assets](https://github.com/GeoSyntax/threejs-scene-assets)
GitHub Pages site. Its source manifest records the upstream revision and
SHA-256 checksum for each mirrored file. The Draco decoder remains in this
repository's `public/draco/` directory so the editor can load it from the
same origin.

## 工程结构

```text
src/editor/
  index.vue       编辑器工作台与场景操作
  editor.vue      Three.js 编辑器实例生命周期
  left.vue        案例、模型、灯光和组件面板
  right.vue       场景树、环境与渲染设置
  compoents/      可插拔三维组件
public/
  editorJson/     示例场景数据
  draco/          Draco 模型解码器
```

## 数据说明

场景配置默认保存在当前浏览器中。清理浏览器站点数据会同时移除本地场景和已缓存模型，重要场景请先导出 JSON 备份。

## License

本项目使用 [Apache License 2.0](./LICENSE)。源码中的第三方实现与参考案例保留各自的作者说明。
