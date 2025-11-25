# 图床服务

一个简易的全栈 TypeScript 图床服务，支持图片上传、查看、删除和直链访问。

## 技术栈

- **前端**: React + TypeScript + Vite + TailwindCSS + ShadcnUI
- **后端**: Bun + Express + TypeScript
- **数据库**: Drizzle ORM + SQLite
- **包管理器**: Bun

## 功能特性

- ✅ 图片上传（支持拖拽上传）
- ✅ 图片列表展示
- ✅ 图片删除
- ✅ 图片直链访问
- ✅ 复制图片链接
- ✅ 响应式布局

## 快速开始

### 1. 安装依赖

```bash
bun run install:all
```

### 2. 开发模式

启动后端服务（在一个终端中）:

```bash
bun run dev:backend
```

启动前端开发服务器（在另一个终端中）:

```bash
bun run dev:frontend
```

前端开发服务器会自动将 API 请求代理到后端。

### 3. 生产模式

构建前端并启动服务:

```bash
bun run build
bun run start
```

服务将运行在 `http://localhost:3000`

## 项目结构

```
├── backend/                 # 后端代码
│   ├── src/
│   │   ├── index.ts        # 入口文件
│   │   ├── db/
│   │   │   ├── index.ts    # 数据库连接
│   │   │   └── schema.ts   # Drizzle ORM Schema
│   │   └── routes/
│   │       └── images.ts   # 图片路由
│   ├── drizzle.config.ts   # Drizzle 配置
│   ├── uploads/            # 图片存储目录
│   ├── data/               # SQLite 数据库目录
│   └── public/             # 前端构建输出
│
├── frontend/               # 前端代码
│   ├── src/
│   │   ├── components/     # React 组件
│   │   ├── lib/            # 工具函数和 API
│   │   ├── App.tsx         # 主组件
│   │   └── main.tsx        # 入口文件
│   └── ...
│
└── package.json            # 根目录脚本
```

## API 接口

| 方法 | 路径 | 描述 |
|------|------|------|
| POST | /api/images/upload | 上传图片 |
| GET | /api/images | 获取图片列表 |
| GET | /api/images/:id | 获取单张图片信息 |
| DELETE | /api/images/:id | 删除图片 |
| GET | /uploads/:filename | 图片直链访问 |

## 数据库命令

```bash
# 生成迁移文件
cd backend && bun run db:generate

# 执行迁移
cd backend && bun run db:migrate

# 打开 Drizzle Studio 查看数据
cd backend && bun run db:studio
```

## 配置说明

- 默认端口: 3000
- 最大上传文件大小: 10MB
- 支持的图片格式: JPEG, PNG, GIF, WebP, SVG

## 环境变量

- `PORT`: 服务端口（默认 3000）
