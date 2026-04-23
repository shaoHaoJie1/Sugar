<template>
  <view class="module-card" :style="{ backgroundColor: bgColor }" @click="handleClick">
    <view class="card-icon">
      <image :src="icon" mode="aspectFit" class="icon-image" />
    </view>
    <view class="card-content">
      <text class="card-title">{{ title }}</text>
      <text class="card-desc">{{ desc }}</text>
    </view>
    <view class="card-progress" v-if="showProgress">
      <view class="progress-bar">
        <view class="progress-fill" :style="{ width: progress + '%', backgroundColor: progressColor }"></view>
      </view>
      <text class="progress-text">{{ progress }}%</text>
    </view>
    <view class="card-badge" v-if="badge">
      <text>{{ badge }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  title: string
  desc?: string
  icon: string
  bgColor?: string
  progress?: number
  progressColor?: string
  showProgress?: boolean
  badge?: string
}

const props = withDefaults(defineProps<Props>(), {
  bgColor: '#FFFFFF',
  progress: 0,
  progressColor: '#FF6B6B',
  showProgress: false
})

const emit = defineEmits<{
  click: []
}>()

function handleClick() {
  emit('click')
}
</script>

<style lang="scss" scoped>
.module-card {
  display: flex;
  flex-direction: column;
  padding: 32rpx;
  border-radius: 32rpx;
  background: #FFFFFF;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.12);
  position: relative;
  overflow: hidden;
  transition: transform 0.3s ease;

  &:active {
    transform: scale(0.95);
  }

  .card-icon {
    width: 120rpx;
    height: 120rpx;
    margin-bottom: 24rpx;
    display: flex;
    align-items: center;
    justify-content: center;

    .icon-image {
      width: 100%;
      height: 100%;
    }
  }

  .card-content {
    .card-title {
      font-size: 36rpx;
      font-weight: bold;
      color: #333333;
      margin-bottom: 8rpx;
    }

    .card-desc {
      font-size: 28rpx;
      color: #666666;
    }
  }

  .card-progress {
    margin-top: 24rpx;
    display: flex;
    align-items: center;
    gap: 16rpx;

    .progress-bar {
      flex: 1;
      height: 16rpx;
      background: #EEEEEE;
      border-radius: 8rpx;
      overflow: hidden;

      .progress-fill {
        height: 100%;
        border-radius: 8rpx;
        transition: width 0.5s ease;
      }
    }

    .progress-text {
      font-size: 24rpx;
      color: #999999;
    }
  }

  .card-badge {
    position: absolute;
    top: 24rpx;
    right: 24rpx;
    background: linear-gradient(135deg, #FFB347, #FF6B6B);
    color: #FFFFFF;
    font-size: 24rpx;
    padding: 8rpx 16rpx;
    border-radius: 16rpx;
  }
}
</style>