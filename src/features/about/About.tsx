const About = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">关于项目</h1>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4">架构理念</h2>
        <p className="text-gray-700 mb-4">
          本项目基于 bulletproof-react 的架构设计理念，采用现代化的前端开发模式：
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
          <li>Feature-based 架构：按功能模块组织代码</li>
          <li>组件分层：UI组件、布局组件等分类管理</li>
          <li>TypeScript：提供类型安全</li>
          <li>模块化设计：高内聚、低耦合</li>
        </ul>

        <h2 className="text-2xl font-semibold mb-4">目录结构</h2>
        <div className="bg-gray-50 rounded p-4 font-mono text-sm">
          <pre>{`src/
├── app/          # 应用入口和路由配置
├── components/   # 可复用的UI组件
├── config/       # 配置文件
├── features/     # 按功能组织的业务模块
├── hooks/        # 自定义React Hooks
├── lib/          # 工具库和第三方集成
├── types/        # TypeScript类型定义
└── utils/        # 通用工具函数`}</pre>
        </div>
      </div>
    </div>
  )
}

export default About
