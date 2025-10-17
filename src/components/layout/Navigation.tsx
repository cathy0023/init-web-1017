import { Link } from 'react-router-dom'

const Navigation = () => {
  return (
    <nav className="bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-xl font-bold text-gray-800">
            Init Web
          </Link>
          <div className="space-x-4">
            <Link to="/" className="text-gray-600 hover:text-gray-900">
              首页
            </Link>
            <Link to="/about" className="text-gray-600 hover:text-gray-900">
              关于
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
