// 应用配置常量
export const APP_CONFIG = {
  name: 'Init Web',
  version: '0.1.0',
  description: '基于 bulletproof-react 架构的现代化 React 项目',
} as const

// API 配置
export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
  timeout: 10000,
} as const
