import { http } from '@/utils/http'

/**
 * 查询AIGC任务进度
 */
export const queryAigcTaskApi = (dto: QueryAigcTaskDTO) => {
  return http.post<QueryAigcTaskVO>('/api/v1/aigc/tasks/query', dto)
}

export interface QueryAigcTaskDTO {
  taskId: string
}

export interface QueryAigcTaskVO {
  taskStatus: number
  taskFailedMsg: string
  successResult: any
}
