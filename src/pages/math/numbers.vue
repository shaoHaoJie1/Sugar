<template>
  <view class="numbers-page">
    <!-- 数字展示 -->
    <view class="number-display">
      <text class="big-number">{{ currentNumber }}</text>
      <view class="number-items">
        <text class="item" v-for="i in currentNumber" :key="i">🍎</text>
      </view>
    </view>

    <!-- 操作按钮 -->
    <view class="actions">
      <view class="action-btn speak-btn" @click="playNumber">
        <text class="btn-icon">🔊</text>
        <text class="btn-text">听发音</text>
      </view>
    </view>

    <!-- 学习控制 -->
    <view class="controls">
      <GameButton text="上一个" type="warning" size="medium" @click="prevNumber" />
      <GameButton text="我学会了！" type="success" size="medium" @click="markLearned" />
      <GameButton text="下一个" type="primary" size="medium" @click="nextNumber" />
    </view>

    <!-- 进度 -->
    <view class="progress-indicator">
      <text>{{ currentIndex + 1 }} / {{ numbers.length }}</text>
    </view>

    <!-- 成功动画 -->
    <view class="success-overlay" v-if="showSuccess">
      <text class="success-icon">🎉</text>
      <text class="success-text">太棒了！</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { GameButton } from '@/components/common'
import { playSound, playVoice, delay } from '@/utils'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

const numbers = ref([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
const currentIndex = ref(0)
const learnedSet = ref<Set<number>>(new Set())
const showSuccess = ref(false)

const currentNumber = computed(() => numbers.value[currentIndex.value])
const isLearned = computed(() => learnedSet.value.has(currentNumber.value))

function playNumber() {
  playSound('click')
  playVoice(`${currentNumber.value}`)
}

function prevNumber() {
  if (currentIndex.value > 0) {
    currentIndex.value--
    playSound('click')
  }
}

function nextNumber() {
  if (currentIndex.value < numbers.value.length - 1) {
    currentIndex.value++
    playSound('click')
  } else {
    playSound('complete')
    uni.showToast({ title: '全部学完了！', icon: 'success' })
    userStore.addProgress('math', 10)
    userStore.completeTodayStudy()
  }
}

async function markLearned() {
  learnedSet.value.add(currentNumber.value)
  playSound('success')
  showSuccess.value = true
  await delay(1500)
  showSuccess.value = false
  nextNumber()
}
</script>

<style lang="scss" scoped>
.numbers-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #4ECDC4 0%, #F0FFF8 30%);
  padding: 32rpx;
  display: flex;
  flex-direction: column;
  align-items: center;

  .number-display {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    .big-number {
      font-size: 200rpx;
      font-weight: bold;
      color: #FFFFFF;
      text-shadow: 0 8rpx 24rpx rgba(78, 205, 196, 0.5);
    }

    .number-items {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      max-width: 600rpx;
      margin-top: 32rpx;

      .item {
        font-size: 48rpx;
        margin: 8rpx;
      }
    }
  }

  .actions {
    margin-bottom: 48rpx;

    .action-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16rpx;
      padding: 24rpx 48rpx;
      background: #FFFFFF;
      border-radius: 32rpx;
      box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);

      &:active {
        transform: scale(0.95);
      }

      .btn-icon {
        font-size: 48rpx;
      }

      .btn-text {
        font-size: 32rpx;
        color: #333333;
      }
    }
  }

  .controls {
    display: flex;
    gap: 24rpx;
    margin-bottom: 32rpx;
  }

  .progress-indicator {
    text {
      font-size: 32rpx;
      color: #666666;
    }
  }

  .success-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.9);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 100;

    .success-icon {
      font-size: 160rpx;
    }

    .success-text {
      font-size: 48rpx;
      font-weight: bold;
      color: #4ECDC4;
      margin-top: 32rpx;
    }
  }
}
</style>