<template>
  <view class="game-button" :class="[size, type]" @click="handleClick">
    <image v-if="icon" :src="icon" mode="aspectFit" class="btn-icon" />
    <text class="btn-text">{{ text }}</text>
  </view>
</template>

<script setup lang="ts">
interface Props {
  text: string
  icon?: string
  type?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
  size?: 'small' | 'medium' | 'large'
}

const props = withDefaults(defineProps<Props>(), {
  type: 'primary',
  size: 'medium'
})

const emit = defineEmits<{
  click: []
}>()

function handleClick() {
  emit('click')
}
</script>

<style lang="scss" scoped>
.game-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16rpx;
  border-radius: 32rpx;
  transition: all 0.3s ease;
  font-weight: bold;

  &:active {
    transform: scale(0.92);
  }

  // 尺寸
  &.small {
    padding: 16rpx 32rpx;
    font-size: 28rpx;
  }

  &.medium {
    padding: 24rpx 48rpx;
    font-size: 32rpx;
  }

  &.large {
    padding: 32rpx 64rpx;
    font-size: 36rpx;
  }

  // 类型
  &.primary {
    background: linear-gradient(135deg, #FF6B6B, #FF8A80);
    color: #FFFFFF;
    box-shadow: 0 8rpx 24rpx rgba(255, 107, 107, 0.4);
  }

  &.secondary {
    background: linear-gradient(135deg, #4ECDC4, #44A08D);
    color: #FFFFFF;
    box-shadow: 0 8rpx 24rpx rgba(78, 205, 196, 0.4);
  }

  &.success {
    background: linear-gradient(135deg, #A8E6CF, #88D8B0);
    color: #FFFFFF;
    box-shadow: 0 8rpx 24rpx rgba(168, 230, 207, 0.4);
  }

  &.warning {
    background: linear-gradient(135deg, #FFE66D, #FFD93D);
    color: #333333;
    box-shadow: 0 8rpx 24rpx rgba(255, 230, 109, 0.4);
  }

  &.danger {
    background: linear-gradient(135deg, #FF8A80, #FF5252);
    color: #FFFFFF;
    box-shadow: 0 8rpx 24rpx rgba(255, 138, 128, 0.4);
  }

  .btn-icon {
    width: 48rpx;
    height: 48rpx;
  }

  .btn-text {
    text-align: center;
  }
}
</style>