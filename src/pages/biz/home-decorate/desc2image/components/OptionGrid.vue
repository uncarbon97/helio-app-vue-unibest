<template>
  <view class="options-container">
    <view
      v-for="item in props.options"
      :key="item.value"
      class="option-item"
      :class="{ active: isSelected(item) }"
      @click="selectOption(item)"
    >
      {{ item.label }}
    </view>
  </view>
</template>

<script setup>
import { isEmpty } from 'lodash-es'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: null,
  },
  options: {
    type: Array,
    required: true,
    default: () => [],
  },
})

const emit = defineEmits(['update:modelValue'])

const isSelected = (optionItem) => {
  return optionItem.value === props.modelValue
}

const selectOption = (optionItem) => {
  emit('update:modelValue', optionItem.value)
}

// 自动选取第一个选项
watch(
  () => props.options,
  (newOptions) => {
    if (!isEmpty(newOptions) && props.modelValue === null) {
      selectOption(newOptions[0])
    }
  },
  { immediate: true },
)
</script>

<style scoped>
.options-container {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
}

.option-item {
  padding: 20rpx 30rpx;
  background-color: #f5f5f5;
  border-radius: 10rpx;
  font-size: 28rpx;
  color: #666;
  transition: all 0.3s;
}

.option-item.active {
  background-color: #007aff;
  color: #fff;
}
</style>
