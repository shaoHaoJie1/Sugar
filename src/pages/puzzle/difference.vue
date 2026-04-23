<template>
  <view class="difference-page">
    <!-- 游戏区域 -->
    <view class="game-area">
      <text class="instruction">找出两幅图中的不同之处</text>

      <!-- 左图 -->
      <view class="image-container">
        <image
          class="game-image"
          :src="leftImage"
          mode="aspectFit"
          @click="checkDifference($event, 'left')"
        />
        <view
          class="marker"
          v-for="diff in foundDiffs"
          :key="diff.id"
          :style="{ left: diff.x + 'px', top: diff.y + 'px' }"
        >
          <text class="marker-icon">✓</text>
        </view>
      </view>

      <!-- 右图 -->
      <view class="image-container">
        <image
          class="game-image"
          :src="rightImage"
          mode="aspectFit"
          @click="checkDifference($event, 'right')"
        />
        <view
          class="marker"
          v-for="diff in foundDiffs"
          :key="diff.id"
          :style="{ left: diff.x + 'px', top: diff.y + 'px' }"
        >
          <text class="marker-icon">✓</text>
        </view>
      </view>
    </view>

    <!-- 进度 -->
    <view class="progress-area">
      <text class="found-count">已找到：{{ foundDiffs.length }} / {{ totalDiffs }}</text>
      <view class="diff-indicators">
        <view class="indicator" v-for="i in totalDiffs" :key="i" :class="{ found: i <= foundDiffs.length }">
          <text>{{ i <= foundDiffs.length ? '✓' : '?' }}</text>
        </view>
      </view>
    </view>

    <!-- 提示按钮 -->
    <view class="hint-btn" @click="showHint">
      <text class="hint-icon">💡</text>
      <text class="hint-text">提示</text>
    </view>

    <!-- 成功动画 -->
    <view class="success-overlay" v-if="completed">
      <text class="success-icon">🎉</text>
      <text class="success-text">全部找到！</text>
      <GameButton text="下一关" type="primary" size="large" @click="nextLevel" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { GameButton } from '@/components/common'
import { playSound } from '@/utils'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

const leftImage = ref('/static/images/puzzle/left1.svg')
const rightImage = ref('/static/images/puzzle/right1.svg')

interface Difference {
  id: number
  x: number
  y: number
  found: boolean
}

const differences = ref<Difference[]>([
  { id: 1, x: 50, y: 30, found: false },
  { id: 2, x: 120, y: 80, found: false },
  { id: 3, x: 80, y: 150, found: false }
])

const foundDiffs = computed(() => differences.value.filter(d => d.found))
const totalDiffs = computed(() => differences.value.length)
const completed = computed(() => foundDiffs.value.length === totalDiffs.value)

function checkDifference(event: any, side: string) {
  // 简化版：点击时随机判断是否找到
  const touch = event.touches?.[0] || event.detail
  if (!touch) return

  // 查找最近的差异点
  for (const diff of differences.value) {
    if (!diff.found) {
      const distance = Math.abs(touch.x - diff.x) + Math.abs(touch.y - diff.y)
      if (distance < 30) {
        diff.found = true
        playSound('success')

        if (completed.value) {
          playSound('complete')
          userStore.addProgress('puzzle', 10)
          userStore.completeTodayStudy()
        }
        return
      }
    }
  }

  playSound('click')
}

function showHint() {
  const notFound = differences.value.find(d => !d.found)
  if (notFound) {
    uni.showToast({
      title: '看看这里附近~',
      icon: 'none'
    })
  }
}

function nextLevel() {
  // 重置游戏
  differences.value.forEach(d => d.found = false)
}

nextLevel()
</script>

<style lang="scss" scoped>
.difference-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #A8E6CF 0%, #F0FFF0 30%);
  padding: 32rpx;
  display: flex;
  flex-direction: column;

  .game-area {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;

    .instruction {
      font-size: 28rpx;
      color: #666666;
      margin-bottom: 24rpx;
    }

    .image-container {
      width: 100%;
      max-width: 600rpx;
      background: #FFFFFF;
      border-radius: 24rpx;
      padding: 16rpx;
      margin-bottom: 24rpx;
      position: relative;

      .game-image {
        width: 100%;
        height: 300rpx;
      }

      .marker {
        position: absolute;
        width: 48rpx;
        height: 48rpx;
        background: #A8E6CF;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4rpx 12rpx rgba(168, 230, 207, 0.4);

        .marker-icon {
          font-size: 24rpx;
          color: #FFFFFF;
        }
      }
    }
  }

  .progress-area {
    background: #FFFFFF;
    border-radius: 24rpx;
    padding: 24rpx;
    margin-bottom: 24rpx;

    .found-count {
      font-size: 28rpx;
      color: #333333;
      margin-bottom: 16rpx;
    }

    .diff-indicators {
      display: flex;
      gap: 16rpx;

      .indicator {
        width: 48rpx;
        height: 48rpx;
        background: #F5F5F5;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;

        &.found {
          background: #A8E6CF;
        }

        text {
          font-size: 24rpx;
          color: #333333;
        }
      }
    }
  }

  .hint-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8rpx;
    padding: 16rpx 32rpx;
    background: #FFE66D;
    border-radius: 24rpx;

    .hint-icon {
      font-size: 32rpx;
    }

    .hint-text {
      font-size: 28rpx;
      color: #333333;
    }
  }

  .success-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.95);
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
      color: #A8E6CF;
      margin-top: 32rpx;
      margin-bottom: 48rpx;
    }
  }
}
</style>