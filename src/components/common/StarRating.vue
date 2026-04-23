<template>
  <view class="star-rating">
    <view class="star" v-for="i in maxStars" :key="i" :class="{ active: i <= currentStars }">
      <text class="star-icon">{{ i <= currentStars ? '★' : '☆' }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  score: number   // 0-100
  maxStars?: number
}

const props = withDefaults(defineProps<Props>(), {
  maxStars: 5
})

const currentStars = computed(() => {
  const threshold = 100 / props.maxStars
  return Math.floor(props.score / threshold)
})
</script>

<style lang="scss" scoped>
.star-rating {
  display: flex;
  gap: 8rpx;

  .star {
    .star-icon {
      font-size: 48rpx;
      color: #CCCCCC;
      transition: all 0.3s ease;
    }

    &.active .star-icon {
      color: #FFE66D;
      text-shadow: 0 0 16rpx rgba(255, 230, 109, 0.6);
    }
  }
}
</style>