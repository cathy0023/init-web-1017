const Home = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        欢迎来到 Init Web
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        这是一个基于 bulletproof-react 架构理念构建的现代化 React 项目
      </p>
      <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">项目特性</h2>
        <ul className="text-left space-y-2">
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            基于 Vite 的快速构建工具
          </li>
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            TypeScript 类型安全
          </li>
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            React Router 路由管理
          </li>
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            Feature-based 架构设计
          </li>
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            模块化的组件组织
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Home
