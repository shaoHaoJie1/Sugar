<template>
  <view class="jigsaw-page">
    <!-- 拼图区域 -->
    <view class="puzzle-area">
      <!-- 目标图 -->
      <view class="target-area">
        <text class="label">目标图</text>
        <image class="target-image" :src="targetImage" mode="aspectFit" />
      </view>

      <!-- 拼图块 -->
      <view class="pieces-area">
        <view
          class="piece"
          v-for="(piece, index) in pieces"
          :key="index"
          :class="{ placed: piece.placed }"
          @click="placePiece(index)"
        >
          <image class="piece-image" :src="piece.image" mode="aspectFit" v-if="!piece.placed" />
        </view>
      </view>

      <!-- 已放置区域 -->
      <view class="placed-area">
        <view
          class="placed-slot"
          v-for="slot in slots"
          :key="slot.id"
          :class="{ filled: slot.filled }"
        >
          <image v-if="slot.filled" class="slot-image" :src="slot.image" mode="aspectFit" />
        </view>
      </view>
    </view>

    <!-- 进度 -->
    <view class="progress-bar">
      <view class="progress-fill" :style="{ width: progressWidth }"></view>
    </view>

    <!-- 成功动画 -->
    <view class="success-overlay" v-if="completed">
      <text class="success-icon">🎉</text>
      <text class="success-text">拼图完成！</text>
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

// 拼图数据
const targetImage = ref('/static/images/puzzle/animals.svg')

interface Piece {
  image: string
  placed: boolean
  position: number
}

interface Slot {
  id: number
  filled: boolean
  image: string
}

const pieces = ref<Piece[]>([])
const slots = ref<Slot[]>([
  { id: 0, filled: false, image: '' },
  { id: 1, filled: false, image: '' },
  { id: 2, filled: false, image: '' },
  { id: 3, filled: false, image: '' }
])

const placedCount = computed(() => slots.value.filter(s => s.filled).length)
const progressWidth = computed(() => `${(placedCount.value / 4) * 100}%`)
const completed = computed(() => placedCount.value === 4)

function initGame() {
  // 模拟4块拼图
  const pieceData: Piece[] = [
    { image: '/static/images/puzzle/piece1.svg', placed: false, position: 0 },
    { image: '/static/images/puzzle/piece2.svg', placed: false, position: 1 },
    { image: '/static/images/puzzle/piece3.svg', placed: false, position: 2 },
    { image: '/static/images/puzzle/piece4.svg', placed: false, position: 3 }
  ]

  pieces.value = shuffle(pieceData)
  slots.value.forEach(s => {
    s.filled = false
    s.image = ''
  })
}

function placePiece(index: number) {
  const piece = pieces.value[index]
  if (piece.placed) return

  // 找到正确的槽位
  const slot = slots.value[piece.position]
  if (!slot.filled) {
    piece.placed = true
    slot.filled = true
    slot.image = piece.image
    playSound('click')

    if (completed.value) {
      playSound('complete')
      userStore.addProgress('puzzle', 10)
      userStore.completeTodayStudy()
    }
  }
}

function resetGame() {
  initGame()
}

initGame()
</script>

<style lang="scss" scoped>
.jigsaw-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #A8E6CF 0%, #F0FFF0 30%);
  padding: 32rpx;
  display: flex;
  flex-direction: column;

  .puzzle-area {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;

    .target-area {
      background: #FFFFFF;
      border-radius: 24rpx;
      padding: 16rpx;
      margin-bottom: 24rpx;
      text-align: center;

      .label {
        font-size: 24rpx;
        color: #999999;
      }

      .target-image {
        width: 200rpx;
        height: 200rpx;
        margin-top: 8rpx;
      }
    }

    .pieces-area {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16rpx;
      margin-bottom: 32rpx;

      .piece {
        width: 100rpx;
        height: 100rpx;
        background: #FFFFFF;
        border-radius: 16rpx;
        box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;

        &:active {
          transform: scale(0.9);
        }

        &.placed {
          background: #EEEEEE;
          opacity: 0.5;
        }

        .piece-image {
          width: 80rpx;
          height: 80rpx;
        }
      }
    }

    .placed-area {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16rpx;
      background: #FFFFFF;
      border-radius: 24rpx;
      padding: 24rpx;

      .placed-slot {
        width: 150rpx;
        height: 150rpx;
        background: #F5F5F5;
        border-radius: 16rpx;
        border: 4rpx dashed #CCCCCC;
        display: flex;
        align-items: center;
        justify-content: center;

        &.filled {
          background: #A8E6CF;
          border: none;
        }

        .slot-image {
          width: 120rpx;
          height: 120rpx;
        }
      }
    }
  }

  .progress-bar {
    height: 16rpx;
    background: #EEEEEE;
    border-radius: 8rpx;
    margin-top: 32rpx;

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #A8E6CF, #88D8B0);
      border-radius: 8rpx;
      transition: width 0.3s ease;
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