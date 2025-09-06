<route lang="json5">
{
  style: {
    navigationBarTitleText: '描述生图',
  },
}
</route>

<template>
  <view class="form" :style="{ marginTop: safeAreaInsets?.top + 'px' }">
    <!-- 选择空间类型，如：客厅、卧室、厨房、餐厅 -->
    <view class="section">
      <view class="section-title">选择空间类型</view>
      <OptionGrid v-model="formData.spaceTypeCode" :options="spaceTypeSelectOptions" />
    </view>

    <!-- 选择室内设计风格，如：北欧、现代、中式、奶油风 -->
    <view class="section">
      <view class="section-title">选择设计风格</view>
      <OptionGrid v-model="formData.designStyleCode" :options="designStyleSelectOptions" />
    </view>

    <!-- 选择家具 -->
    <view class="section">
      <view class="section-title">想要的家具</view>
      <view v-for="(item, index) in formData.furniture" :key="index" class="section-row">
        <view class="section-row-border">
          <span class="mr-2">{{ index + 1 }}.</span>
          <view style="width: 80%">
            <wd-select-picker v-if="formData.furniture[index].selectType == FurnitureSelectType.SELECT_OPTION"
              v-model="formData.furniture[index].optionKey" :columns="furnitureSelectOptions"
              @confirm="(eventDetail) => handleFurnitureSelectPickerConfirm(eventDetail, index)" type="radio"
              :show-confirm="false" placeholder="点击此处选择" custom-style="width: 95%"></wd-select-picker>
            <wd-input v-if="formData.furniture[index].selectType == FurnitureSelectType.USER_INPUT"
              v-model="formData.furniture[index].inputText" :maxlength="12" placeholder="点击此处手动输入" clear-trigger="focus"
              clearable custom-style="width: 95%"></wd-input>
          </view>
          <view style="width: 20%">
            <wd-input v-model="formData.furniture[index].qty" placeholder="个数" type="number"
              custom-style="width: 95%"></wd-input>
          </view>
          <span>个</span>
        </view>
        <view class="ml-1">
          <wd-button type="error" size="small" @click="handleFurnitureItemDelete(index)">
            删除
          </wd-button>
        </view>
      </view>
      <view class="text-center w-full">
        <wd-button type="primary" @click="handleFurnitureItemAdd">新增一行</wd-button>
      </view>
    </view>

    <!-- 指定避免出现的事物-->
    <view class="section">
      <view class="section-title">避免出现的事物</view>
      <wd-textarea v-model="formData.avoidThingsText" placeholder="如：不要瓷砖地面" clear-trigger="focus" clearable auto-height
        custom-class="min-h-30" custom-style="border: 1px solid #007aff; padding: 24rpx;" />
    </view>

    <view class="section">
      <wd-button @click="handleFormSubmit" class="w-full" type="success" size="large">
        提交
      </wd-button>
    </view>
  </view>
</template>

<script lang="ts" setup>
import {
  FurnitureSelectType,
  FurnitureListItem,
  Desc2ImageForm,
  homeDecorateDesc2imageGenerateApi,
  HomeDecorateDesc2ImageVO,
} from '@/service/biz/home-decorate/desc2image/desc2imageApi'
import OptionGrid from './components/OptionGrid.vue'
import { CommonUtil } from 'wot-design-uni'
import { queryAigcTaskApi, QueryAigcTaskVO } from '@/service/biz/aigc/task/aigcTaskApi'

// 获取屏幕边界到安全区域距离
const { safeAreaInsets } = uni.getSystemInfoSync()

// 空间类型选项
const spaceTypeSelectOptions = reactive([
  { label: '客厅', value: 'livingRoom' },
  { label: '卧室', value: 'bedroom' },
  { label: '厨房', value: 'kitchen' },
  { label: '餐厅', value: 'diningRoom' },
])

// 设计风格选项
const designStyleSelectOptions = reactive([
  { label: '北欧', value: 'northernEurope' },
  { label: '现代', value: 'modern' },
  { label: '中式', value: 'chinese' },
  { label: '奶油风', value: 'creamStyle' },
])

// 家具选项
const furnitureSelectOptions = [
  {
    value: '__manuel',
    label: '手动输入',
  },
  {
    value: '101',
    label: '电视',
  },
  {
    value: '102',
    label: '双人床',
  },
  {
    value: '103',
    label: '餐桌',
  },
]
function findArrayElement(array: any[], value: any) {
  return array.find((item) => item.value === value)
}

const emptyFurniture: FurnitureListItem = {
  selectType: FurnitureSelectType.SELECT_OPTION,
  optionKey: '',
  optionLabel: '',
  inputText: '',
  qty: 1,
}

const formData: Desc2ImageForm = reactive({
  spaceTypeCode: '',
  spaceTypeLabel: '',
  designStyleCode: '',
  designStyleLabel: '',
  furniture: [],
  avoidThingsText: '',
})

// 家具宫格区增删改查
function handleFurnitureSelectPickerConfirm(eventDetail: { value; selectedItems }, furnitureIndex) {
  if (eventDetail.value === '__manuel') {
    formData.furniture[furnitureIndex].selectType = FurnitureSelectType.USER_INPUT
  }
}

function handleFurnitureItemAdd() {
  formData.furniture.push({ ...emptyFurniture })
}
function handleFurnitureItemDelete(furnitureIndex) {
  formData.furniture.splice(furnitureIndex, 1)
}

async function handleFormSubmit() {
  // 添加优雅的validate方法，对于手动输入的但是为空的，提示
  if (
    formData.furniture.some(
      (item) => item.selectType === FurnitureSelectType.USER_INPUT && !item.inputText,
    )
  ) {
    uni.showToast({
      title: '您选择了手动输入的家具，请填写名称',
      icon: 'error',
    })
    return
  }

  if (formData.furniture.some((item) => item.qty <= 0)) {
    uni.showToast({
      title: '家具数量必须大于等于1',
      icon: 'error',
    })
    return
  }
  formData.spaceTypeLabel = findArrayElement(spaceTypeSelectOptions, formData.spaceTypeCode)?.label
  formData.designStyleLabel = findArrayElement(
    designStyleSelectOptions,
    formData.designStyleCode,
  )?.label

  const generateApiRet: IResData<HomeDecorateDesc2ImageVO> = await homeDecorateDesc2imageGenerateApi(formData);
  await waitGenerating(generateApiRet.data);
}

async function waitGenerating(vo: HomeDecorateDesc2ImageVO) {
  if (vo.taskId) {
    // 延时3秒后开始轮询
    await new Promise(resolve => setTimeout(resolve, 3000));

    // 轮询查询，最多30秒（20次，每次1.5秒）
    const maxAttempts = 20;
    for (let i = 0; i < maxAttempts; i++) {
      try {
        const apiResult: IResData<QueryAigcTaskVO> = await queryAigcTaskApi({ taskId: vo.taskId });
        const res = apiResult.data;

        if (res.taskStatus === 200) {
          // 任务成功，显示图片
          if (res.successResult?.url) {
            // 这里替换为你实际的图片显示逻辑
            // 例如：uni.previewImage({ urls: [res.successResult.url] });
            // 或者跳转到结果页面
            window.open(res.successResult.url, '_blank'); // 简单示例
          }
          return;
        }

        // 等待1.5秒后继续下一次轮询
        await new Promise(resolve => setTimeout(resolve, 1500));
      } catch (error) {
        console.error('查询任务状态失败:', error);
        return;
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.section {
  padding: 30rpx;
}

.section-title {
  margin-bottom: 20rpx;
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.section-row {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  margin-bottom: 1rem;

  &-border {
    display: flex;
    gap: 0.25rem;
    align-items: center;
    justify-content: center;

    width: 80vw;
    height: 120rpx;
    padding-right: 1rem;

    padding-left: 1rem;
    border: 2px solid #007aff;
    border-radius: 8rpx;
  }

  :deep(.wd-input) {
    font-size: 1rem;
  }
}
</style>
