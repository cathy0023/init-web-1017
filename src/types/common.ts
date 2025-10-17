// 通用类型定义
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  createdAt: Date
}

export interface ApiResponse<T = unknown> {
  data: T
  message: string
  success: boolean
}

export interface PaginationParams {
  page: number
  limit: number
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}
