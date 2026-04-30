# 转身之间

一个纯前端 360 度全景剧情互动游戏 Demo。玩家以第一人称视角进入都市沉浸式社交企划，在全景场景中观察角色、阅读对白、做出选择，并根据好感、真诚、压力、洞察等数值进入不同结局。

![首页预览](public/assets/panoramas/home-hero.png)

## 项目特点

- 纯前端实现，使用 React + Vite + TypeScript。
- 使用 Photo Sphere Viewer 展示 360 度全景剧情场景。
- 包含 8 个主线章节、5 位原创成年角色、7 个结局。
- 支持角色好感、主角状态、选择分支和结局解锁。
- 支持本地存档，刷新后可继续游戏。
- 已接入首页图、章节图和结局图资源。
- 提供 Vitest 单元测试，覆盖剧情引擎、存档和核心界面行为。

## 在线体验方式

本项目是静态前端项目，可以部署到 GitHub Pages、Vercel、Netlify 等静态托管平台。

本地运行：

```powershell
npm install
npm run dev
```

浏览器打开终端输出的本地地址，例如：

```text
http://localhost:5174/
```

## 常用命令

```powershell
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 运行测试
npm test

# 生产构建
npm run build

# 本地预览生产构建
npm run preview
```

## 剧情简介

玩家扮演一名刚离职的互动影像策划，被朋友邀请参加一档名为「城市灵感实验」的沉浸式社交企划。玩家以为这只是一次普通的商业拍摄前测，却发现自己被安排进入多个 360 度全景场景中，与五位风格截然不同的女性共同完成任务、解开误会，并逐渐发现这场企划背后还有一个关于「真实选择」的隐藏考验。

## 主要角色

| 角色 | 身份 | 性格关键词 |
| --- | --- | --- |
| 林晚晴 | 投资顾问 | 清醒、克制、慢热 |
| 许可 | 舞蹈博主 | 明亮、直觉、热烈 |
| 沈若予 | 自由插画师 | 温柔、细腻、治愈 |
| 顾南乔 | 酒店运营经理 | 优雅、试探、强势 |
| 唐小满 | AI 产品实习生 | 聪明、俏皮、直球 |

## 核心玩法

玩家在每个章节中会看到一张全景图，并通过底部对白和选择推进剧情。不同选择会影响：

- 五位角色的好感度。
- 主角的真诚、压力、洞察数值。
- 后续章节中的可选项。
- 最终进入的结局。

当正式 PNG 全景图存在时，游戏会优先启用全景查看器；如果图片缺失，会回退到 SVG 占位图，避免页面卡在加载状态。

## 项目结构

```text
panorama-romance-game/
├─ public/
│  └─ assets/
│     └─ panoramas/        # 首页图、章节全景图、结局图
├─ scripts/
│  └─ generate-panoramas.mjs
├─ specs/                  # 剧情与全景图提示词规格
├─ src/
│  ├─ app/                 # React 页面与全景舞台组件
│  ├─ game/                # 剧情数据、角色、结局、状态引擎、存档
│  └─ test/                # 测试配置
├─ TODO.md
├─ package.json
└─ README.md
```

## 图片资源

当前已包含：

- `home-hero.png`：首页首屏背景图。
- `scene-0.png` 到 `scene-7.png`：8 个章节全景图。
- `ending-*.png`：7 个结局专属图。
- 对应 SVG 占位图：用于资源缺失时回退显示。

如需重新生成章节图，可参考：

- [specs/README.md](specs/README.md)
- [specs/panorama-prompts.md](specs/panorama-prompts.md)
- [scripts/generate-panoramas.mjs](scripts/generate-panoramas.mjs)

## 测试状态

当前测试覆盖：

- 剧情状态初始化与选择推进。
- 条件选择与结局判定。
- 本地存档读写和损坏存档清理。
- 首页角色介绍展示。
- 全景图资源回退逻辑。

运行：

```powershell
npm test
```

## 技术栈

- React
- TypeScript
- Vite
- Photo Sphere Viewer
- Lucide React
- Vitest
- Testing Library

## 后续可扩展方向

- 增加更多章节和角色支线。
- 加入章节选择、自动播放对白、回看日志。
- 为每个热点增加独立对白或隐藏线索。
- 对全景查看库做懒加载，降低首包体积。
- 部署到 GitHub Pages 或 Vercel。
