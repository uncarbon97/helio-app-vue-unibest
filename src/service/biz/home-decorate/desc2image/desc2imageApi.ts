import { http } from '@/utils/http'

export enum FurnitureSelectType {
  SELECT_OPTION = 1,
  USER_INPUT = 2,
}

/**
 * 描述生图
 */
export const homeDecorateDesc2imageGenerateApi = (form: Desc2ImageForm) => {
  return http.post<HomeDecorateDesc2ImageVO>('/api/v1/aigc/home-decorate/desc2image/generate', form)
}

export interface Desc2ImageForm {
  spaceTypeCode: string
  spaceTypeLabel: string
  designStyleCode: string
  designStyleLabel: string
  furniture: FurnitureListItem[]
  avoidThingsText: string
}

export interface FurnitureListItem {
  selectType: FurnitureSelectType
  optionKey: string
  optionLabel: string
  inputText: string
  qty: number
}

export interface HomeDecorateDesc2ImageVO {
  taskId: string
}
