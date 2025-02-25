export interface AppUserProfileModel {
  avatar: string
  nickname: string
  birthday: string
  gender: GenderEnum
}

export const GenderEnumLabels = ['保密', '男', '女']
export enum GenderEnum {
  UNKNOWN = 0,
  MALE = 1,
  FEMALE = 2,
}
