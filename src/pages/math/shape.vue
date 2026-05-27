<template>
  <view class="shape-page">
    <!-- 题目说明 -->
    <view class="instruction">
      <text class="instruction-text">把图形拖到正确的位置</text>
    </view>

    <!-- 目标轮廓区域 -->
    <view class="targets-area">
      <view
        class="target-slot"
        v-for="(target, tIndex) in targets"
        :key="tIndex"
        :class="{ matched: target.matched }"
        @click="onTargetTap(tIndex)"
      >
        <view class="shape-outline" v-if="!target.matched">
          <view :class="['outline-shape', 'outline-' + target.shape]"></view>
        </view>
        <view class="matched-shape" v-else>
          <view :class="['shape-fill', 'fill-' + target.shape]"></view>
        </view>
        <text class="target-name">{{ target.name }}</text>
      </view>
    </view>

    <!-- 可选图形 -->
    <view class="shapes-area">
      <view
        class="shape-card"
        v-for="(shape, sIndex) in availableShapes"
        :key="sIndex"
        :class="{ selected: selectedShape === sIndex, used: shape.used }"
        @click="selectShape(sIndex)"
      >
        <view :class="['shape-fill', 'fill-' + shape.shape]"></view>
        <text class="shape-name">{{ shape.name }}</text>
      </view>
    </view>

    <!-- 进度 -->
    <view class="progress-area">
      <view class="progress-bar">
        <view class="progress-fill" :style="{ width: progressWidth }"></view>
      </view>
      <text class="progress-text">{{ matchedCount }} / {{ targets.length }}</text>
    </view>

    <!-- 成功动画 -->
    <view class="success-overlay" v-if="completed">
      <text class="success-icon">🎉</text>
      <text class="success-text">全部匹配！</text>
      <GameButton text="再来一局" type="primary" size="large" @click="resetGame" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { GameButton } from '@/components/common'
import { playSound, shuffle } from '@/utils'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

interface ShapeData {
  shape: string
  name: string
  used: boolean
}

interface TargetData {
  shape: string
  name: string
  matched: boolean
}

const allShapes: { shape: string; name: string }[] = [
  { shape: 'circle', name: '圆形' },
  { shape: 'triangle', name: '三角形' },
  { shape: 'square', name: '正方形' },
  { shape: 'rectangle', name: '长方形' },
  { shape: 'star', name: '星形' }
]

const targets = ref<TargetData[]>([])
const availableShapes = ref<ShapeData[]>([])
const selectedShape = ref<number | null>(null)
const completed = ref(false)

const matchedCount = computed(() => targets.value.filter(t => t.matched).length)
const progressWidth = computed(() => `${(matchedCount.value / targets.value.length) * 100}%`)

function initGame() {
  const selected = shuffle(allShapes).slice(0, 4)
  targets.value = selected.map(s => ({ ...s, matched: false }))
  availableShapes.value = shuffle(selected.map(s => ({ ...s, used: false })))
  selectedShape.value = null
  completed.value = false
}

function selectShape(index: number) {
  if (availableShapes.value[index].used) return
  selectedShape.value = index
  playSound('click')
}

function onTargetTap(tIndex: number) {
  if (targets.value[tIndex].matched) return
  if (selectedShape.value === null) return

  const shape = availableShapes.value[selectedShape.value]
  const target = targets.value[tIndex]

  if (shape.shape === target.shape) {
    shape.used = true
    target.matched = true
    playSound('success')

    if (targets.value.every(t => t.matched)) {
      completed.value = true
      playSound('complete')
      userStore.addProgress('math', 5)
      userStore.completeTodayStudy()
    }
  } else {
    playSound('error')
  }

  selectedShape.value = null
}

function resetGame() {
  initGame()
}

initGame()
</script>

<style lang="scss" scoped>
.shape-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #4ECDC4 0%, #F0FFF8 30%);
  padding: 32rpx;
  display: flex;
  flex-direction: column;
  align-items: center;

  .instruction {
    background: #FFFFFF;
    border-radius: 32rpx;
    padding: 24rpx 48rpx;
    margin-bottom: 32rpx;
    box-shadow: 0 8rpx 24rpx rgba(78, 205, 196, 0.2);

    .instruction-text {
      font-size: 36rpx;
      font-weight: bold;
      color: #333333;
    }
  }

  .targets-area {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 24rpx;
    margin-bottom: 48rpx;
    width: 100%;

    .target-slot {
      width: 140rpx;
      height: 180rpx;
      background: rgba(255, 255, 255, 0.6);
      border: 4rpx dashed #4ECDC4;
      border-radius: 24rpx;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;

      &.matched {
        background: #FFFFFF;
        border: none;
        box-shadow: 0 8rpx 24rpx rgba(78, 205, 196, 0.3);
      }

      .target-name {
        font-size: 24rpx;
        color: #666666;
        margin-top: 12rpx;
      }
    }
  }

  .shapes-area {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 24rpx;
    margin-bottom: 32rpx;
    width: 100%;

    .shape-card {
      width: 140rpx;
      height: 160rpx;
      background: #FFFFFF;
      border-radius: 24rpx;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      border: 4rpx solid transparent;

      &:active {
        transform: scale(0.95);
      }

      &.selected {
        border-color: #4ECDC4;
        box-shadow: 0 8rpx 24rpx rgba(78, 205, 196, 0.4);
      }

      &.used {
        opacity: 0.3;
      }

      .shape-name {
        font-size: 22rpx;
        color: #666666;
        margin-top: 8rpx;
      }
    }
  }

  .progress-area {
    width: 100%;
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
        background: linear-gradient(90deg, #4ECDC4, #44A08D);
        border-radius: 8rpx;
        transition: width 0.5s ease;
      }
    }

    .progress-text {
      font-size: 28rpx;
      color: #4ECDC4;
      font-weight: bold;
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
      color: #4ECDC4;
      margin-top: 32rpx;
      margin-bottom: 48rpx;
    }
  }
}

/* Shape outlines (dashed borders) */
.outline-circle {
  width: 64rpx;
  height: 64rpx;
  border: 4rpx dashed #999;
  border-radius: 50%;
}

.outline-triangle {
  width: 0;
  height: 0;
  border-left: 36rpx solid transparent;
  border-right: 36rpx solid transparent;
  border-bottom: 64rpx solid #999;
}

.outline-square {
  width: 64rpx;
  height: 64rpx;
  border: 4rpx dashed #999;
}

.outline-rectangle {
  width: 88rpx;
  height: 56rpx;
  border: 4rpx dashed #999;
}

.outline-star {
  width: 64rpx;
  height: 64rpx;
  background: transparent;
  clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
  border: none;
  position: relative;
}

/* Filled shapes */
.fill-circle {
  width: 64rpx;
  height: 64rpx;
  background: #FF6B6B;
  border-radius: 50%;
}

.fill-triangle {
  width: 0;
  height: 0;
  border-left: 36rpx solid transparent;
  border-right: 36rpx solid transparent;
  border-bottom: 64rpx solid #FFB347;
}

.fill-square {
  width: 64rpx;
  height: 64rpx;
  background: #4ECDC4;
}

.fill-rectangle {
  width: 88rpx;
  height: 56rpx;
  background: #A8E6CF;
}

.fill-star {
  width: 64rpx;
  height: 64rpx;
  background: #FFE66D;
  clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
}
</style>
