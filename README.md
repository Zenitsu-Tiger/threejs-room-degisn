# 现代餐厅室内设计 - Three.js 演示项目

一个使用 Three.js 和 React Three Fiber 构建的现代餐厅室内设计3D可视化项目。

![Restaurant Preview](./preview.png)

## 技术栈

- **React 18** - 用户界面库
- **Three.js** - 3D 图形库
- **React Three Fiber** - React 的 Three.js 渲染器
- **React Three Drei** - 有用的 Three.js 辅助组件
- **Vite** - 下一代前端构建工具
- **TypeScript** - 类型安全的 JavaScript

## 功能特点

### 场景元素
- 完整的餐厅室内空间（墙壁、地板、天花板）
- 多组餐桌椅（中央大桌 + 两侧小桌）
- 精致的吧台区域与酒架
- 装饰性吊灯（带动态灯光效果）
- 墙面艺术装饰画和壁灯
- 室内装饰植物

### 视觉效果
- 真实的材质和光照系统
- 地板反射效果
- 动态灯光闪烁
- 雾效和环境氛围
- 高质量阴影

### 交互功能
- **环绕模式**: 鼠标控制旋转、缩放、平移
- **漫游模式**: 自动沿预设路径浏览餐厅
- **自动旋转**: 一键开启/关闭场景自动旋转

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 操作说明

| 操作 | 功能 |
|------|------|
| 鼠标左键拖拽 | 旋转视角 |
| 鼠标右键拖拽 | 平移视角 |
| 滚轮滚动 | 缩放 |
| "自动旋转" 按钮 | 开启/关闭自动旋转 |
| "漫游模式" 按钮 | 切换环绕/漫游模式 |

## 项目结构

```
src/
├── components/
│   ├── RestaurantScene.tsx  # 主场景组件
│   ├── Room.tsx             # 房间结构
│   ├── DiningTable.tsx      # 餐桌
│   ├── Chair.tsx            # 椅子
│   ├── CeilingLamp.tsx      # 吊灯
│   ├── WallDecoration.tsx   # 墙面装饰
│   ├── Plant.tsx            # 植物
│   ├── BarCounter.tsx       # 吧台
│   ├── WineShelf.tsx        # 酒架
│   └── CameraController.tsx # 相机控制器
├── App.tsx                  # 主应用组件
├── main.tsx                 # 入口文件
└── index.css                # 样式文件
```

## 开源3D模型资源

如果您需要更多高质量的3D模型，可以参考以下开源资源：

1. **Sketchfab** (https://sketchfab.com) - 大量免费CC协议模型
2. **Poly Haven** (https://polyhaven.com) - 免费HDR、纹理和3D模型
3. **Kenney Assets** (https://kenney.nl) - 游戏风格3D资源
4. **Quaternius** (https://quaternius.com) - 免费低多边形模型
5. **Three.js Examples** (https://threejs.org/examples) - 官方示例和模型

## 扩展建议

- 添加更多家具模型（使用 GLTF 加载器）
- 实现日夜切换效果
- 添加背景音乐
- 实现点击家具显示信息
- 添加后处理效果（Bloom、SSAO等）

## License

MIT
