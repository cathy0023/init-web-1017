# Init Web

基于 bulletproof-react 架构理念构建的现代化 React 项目初始化模板。

## 项目特性

- ⚡ **Vite** - 快速的构建工具
- 🔷 **TypeScript** - 类型安全的开发体验
- 🧭 **React Router** - 现代化的路由管理
- 📁 **Feature-based 架构** - 按功能模块组织代码
- 🧩 **组件化设计** - 可复用的UI组件
- 🛠️ **ESLint** - 代码质量检查

## 目录结构

```
src/
├── app/                    # 应用入口和路由配置
│   └── App.tsx            # 主应用组件
├── components/            # 可复用的UI组件
│   └── layout/           # 布局组件
├── config/               # 配置文件
│   └── constants.ts      # 应用常量配置
├── features/             # 按功能组织的业务模块
│   ├── home/            # 首页功能
│   └── about/           # 关于页功能
├── hooks/                # 自定义React Hooks
│   └── useLocalStorage.ts # 本地存储Hook
├── lib/                  # 工具库和第三方集成
│   └── api.ts           # API客户端
├── types/                # TypeScript类型定义
│   └── common.ts        # 通用类型
└── utils/                # 通用工具函数
    └── format.ts        # 格式化工具
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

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

### 代码检查

```bash
npm run lint
npm run check-types
```

## 架构理念

本项目遵循 bulletproof-react 的核心设计原则：

1. **Feature-based 架构**：代码按业务功能模块组织，提高可维护性
2. **组件分层**：UI组件、布局组件等分类管理，便于复用
3. **类型安全**：全面使用 TypeScript，提供更好的开发体验
4. **模块化设计**：高内聚、低耦合，便于扩展和测试

## 扩展指南

### 添加新功能模块

1. 在 `src/features/` 下创建新的功能目录
2. 按需添加组件、类型定义和业务逻辑
3. 在路由配置中注册新路由

### 添加新的UI组件

1. 在 `src/components/` 下创建组件目录
2. 遵循组件命名和文件组织规范
3. 导出组件以便其他模块使用

### 配置API接口

1. 在 `src/lib/api.ts` 中添加新的API方法
2. 在 `src/types/` 中定义相关的类型接口
3. 在功能模块中调用API方法
