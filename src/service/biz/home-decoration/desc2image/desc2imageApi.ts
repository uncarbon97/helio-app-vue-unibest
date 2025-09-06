export enum FurnitureSelectType {
  SELECT_OPTION = 1,
  USER_INPUT = 2,
}

/**
 * 描述生图请求体
 */
export interface Desc2ImageForm {
  spaceTypeKey: string
  spaceTypeLabel: string
  designStyleKey: string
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
