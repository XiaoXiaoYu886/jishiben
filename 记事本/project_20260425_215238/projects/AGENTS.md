# 项目上下文

## 技术栈

- **核心**: Vite 7, TypeScript, Express
- **UI**: Tailwind CSS

## 目录结构

```
├── scripts/            # 构建与启动脚本
│   ├── build.sh        # 构建脚本
│   ├── dev.sh          # 开发环境启动脚本
│   ├── prepare.sh      # 预处理脚本
│   └── start.sh        # 生产环境启动脚本
├── server/             # 服务端逻辑
│   ├── routes/         # API 路由
│   ├── server.ts       # Express 服务入口
│   └── vite.ts         # Vite 中间件集成
├── src/                # 前端源码
│   ├── index.css       # 全局样式
│   ├── index.ts        # 客户端入口
│   └── main.ts         # 主逻辑
├── index.html          # 入口 HTML
├── package.json        # 项目依赖管理
├── tsconfig.json       # TypeScript 配置
└── vite.config.ts      # Vite 配置
```

## 包管理规范

**仅允许使用 pnpm** 作为包管理器，**严禁使用 npm 或 yarn**。
**常用命令**：
- 安装依赖：`pnpm add <package>`
- 安装开发依赖：`pnpm add -D <package>`
- 安装所有依赖：`pnpm install`
- 移除依赖：`pnpm remove <package>`

## 开发规范

- 使用 Tailwind CSS 进行样式开发

## 数据库

项目使用 Supabase PostgreSQL 数据库，包含以下表：

### shared_notes (分享笔记表)
| 字段 | 类型 | 说明 |
|------|------|------|
| id | UUID | 主键 |
| note_id | VARCHAR | 原始笔记ID |
| title | VARCHAR | 分享标题 |
| content | TEXT | 笔记内容 |
| description | TEXT | 分享描述 |
| author_name | VARCHAR | 作者名称 |
| tags | TEXT | 标签(JSON) |
| share_code | VARCHAR | 分享码(唯一) |
| is_public | BOOLEAN | 是否公开 |
| view_count | INTEGER | 浏览数 |
| like_count | INTEGER | 点赞数 |
| created_at | TIMESTAMP | 创建时间 |

### note_comments (评论表)
| 字段 | 类型 | 说明 |
|------|------|------|
| id | UUID | 主键 |
| shared_note_id | UUID | 关联分享笔记 |
| author_name | VARCHAR | 评论者名称 |
| content | TEXT | 评论内容 |
| parent_id | UUID | 父评论ID(嵌套) |
| created_at | TIMESTAMP | 创建时间 |

## API 接口

### 分享 API
- `POST /api/share` - 创建分享
- `GET /api/share/:shareCode` - 获取分享详情
- `GET /api/share/public/list` - 获取公开分享列表
- `POST /api/share/:shareCode/like` - 点赞
- `POST /api/share/:shareCode/comment` - 添加评论
- `GET /api/share/:shareCode/comments` - 获取评论列表
