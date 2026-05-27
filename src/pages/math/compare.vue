<template>
  <view class="compare-page">
    <!-- 题目说明 -->
    <view class="instruction">
      <text class="instruction-text">{{ instructionText }}</text>
    </view>

    <!-- 可拖拽卡片区域 -->
    <view class="drag-area" id="dragArea">
      <view
        class="drag-card"
        v-for="(item, index) in shuffledItems"
        :key="item.id"
        :style="{ transform: `translateX(${item.tx}px) translateY(${item.ty}px)`, backgroundColor: item.color, opacity: item.placed ? 0.3 : 1 }"
        @touchstart="onTouchStart(index, $event)"
        @touchmove="onTouchMove(index, $event)"
        @touchend="onTouchEnd(index, $event)"
      >
        <text class="card-number">{{ item.value }}</text>
        <text class="card-emoji">{{ item.emoji }}</text>
      </view>
    </view>

    <!-- 目标槽位 -->
    <view class="slots-area">
      <view class="slot-label">
        <text class="label-text">从小到大排列</text>
      </view>
      <view class="slots-row">
        <view
          class="slot"
          v-for="(slot, sIndex) in slots"
          :key="sIndex"
          :class="{ filled: slot.filled }"
        >
          <text class="slot-number" v-if="slot.filled">{{ slot.value }}</text>
          <text class="slot-hint" v-else>{{ sIndex + 1 }}</text>
        </view>
      </view>
    </view>

    <!-- 得分 -->
    <view class="score-bar">
      <text class="score-text">得分: {{ score }}</text>
      <text class="round-text">第 {{ round }} 关</text>
    </view>

    <!-- 成功动画 -->
    <view class="success-overlay" v-if="showSuccess">
      <text class="success-icon">🎉</text>
      <text class="success-text">排列正确！</text>
      <GameButton text="下一关" type="primary" size="large" @click="nextRound" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { GameButton } from '@/components/common'
import { playSound, delay, randomInt, shuffle } from '@/utils'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

interface DragItem {
  id: number
  value: number
  emoji: string
  color: string
  placed: boolean
  tx: number
  ty: number
  originX: number
  originY: number
}

interface Slot {
  value: number | null
  filled: boolean
}

const score = ref(0)
const round = ref(1)
const showSuccess = ref(false)
const instructionText = ref('把数字从小到大排列')

const emojis = ['🍎', '🍐', '🍊', '🍋', '🍇']
const colors = ['#FF6B6B', '#FFB347', '#4ECDC4', '#FFE66D', '#DDA0DD']

const shuffledItems = ref<DragItem[]>([])
const slots = ref<Slot[]>([])

let draggingIndex = -1
let startX = 0
let startY = 0

function generateRound() {
  const count = Math.min(3 + Math.floor(round.value / 3), 5)
  const nums: number[] = []
  const used = new Set<number>()
  while (nums.length < count) {
    const n = randomInt(1, 10)
    if (!used.has(n)) {
      used.add(n)
      nums.push(n)
    }
  }
  nums.sort((a, b) => a - b)

  slots.value = nums.map(() => ({ value: null, filled: false }))

  const items: DragItem[] = nums.map((v, i) => ({
    id: v,
    value: v,
    emoji: emojis[i % emojis.length],
    color: colors[i % colors.length],
    placed: false,
    tx: 0,
    ty: 0,
    originX: 0,
    originY: 0
  }))

  shuffledItems.value = shuffle(items)
  showSuccess.value = false
}

function onTouchStart(index: number, e: any) {
  if (shuffledItems.value[index].placed) return
  draggingIndex = index
  const touch = e.touches[0]
  startX = touch.clientX - shuffledItems.value[index].tx
  startY = touch.clientY - shuffledItems.value[index].ty
}

function onTouchMove(index: number, e: any) {
  if (draggingIndex !== index) return
  e.preventDefault()
  const touch = e.touches[0]
  shuffledItems.value[index].tx = touch.clientX - startX
  shuffledItems.value[index].ty = touch.clientY - startY
}

function onTouchEnd(index: number, _e: any) {
  if (draggingIndex !== index) return
  draggingIndex = -1

  const item = shuffledItems.value[index]
  // 检查是否放入正确的槽位（最简单的逻辑：按放置顺序检查）
  const nextSlotIndex = slots.value.findIndex(s => !s.filled)
  if (nextSlotIndex === -1) return

  // 判断这个数字是否是当前最小未放置的
  const remaining = shuffledItems.value.filter(i => !i.placed).sort((a, b) => a.value - b.value)
  const smallest = remaining[0]

  if (item.value === smallest.value) {
    // 正确
    item.placed = true
    item.tx = 0
    item.ty = 0
    slots.value[nextSlotIndex].filled = true
    slots.value[nextSlotIndex].value = item.value
    playSound('success')

    // 检查是否全部完成
    if (slots.value.every(s => s.filled)) {
      score.value += 10
      showSuccess.value = true
      playSound('complete')
      userStore.addProgress('math', 5)
      userStore.completeTodayStudy()
    }
  } else {
    // 错误，弹回
    item.tx = 0
    item.ty = 0
    playSound('error')
  }
}

function nextRound() {
  round.value++
  generateRound()
}

generateRound()
</script>

<style lang="scss" scoped>
.compare-page {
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
    margin-bottom: 48rpx;
    box-shadow: 0 8rpx 24rpx rgba(78, 205, 196, 0.2);

    .instruction-text {
      font-size: 36rpx;
      font-weight: bold;
      color: #333333;
    }
  }

  .drag-area {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 24rpx;
    margin-bottom: 48rpx;
    min-height: 200rpx;
    width: 100%;

    .drag-card {
      width: 120rpx;
      height: 140rpx;
      border-radius: 24rpx;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.15);
      transition: opacity 0.3s ease;
      z-index: 10;

      &:active {
        z-index: 20;
      }

      .card-number {
        font-size: 56rpx;
        font-weight: bold;
        color: #FFFFFF;
      }

      .card-emoji {
        font-size: 32rpx;
        margin-top: 4rpx;
      }
    }
  }

  .slots-area {
    width: 100%;
    margin-bottom: 32rpx;

    .slot-label {
      text-align: center;
      margin-bottom: 16rpx;

      .label-text {
        font-size: 28rpx;
        color: #666666;
      }
    }

    .slots-row {
      display: flex;
      justify-content: center;
      gap: 20rpx;

      .slot {
        width: 120rpx;
        height: 140rpx;
        background: rgba(255, 255, 255, 0.5);
        border: 4rpx dashed #4ECDC4;
        border-radius: 24rpx;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;

        &.filled {
          background: #FFFFFF;
          border: none;
          box-shadow: 0 8rpx 24rpx rgba(78, 205, 196, 0.3);
        }

        .slot-number {
          font-size: 56rpx;
          font-weight: bold;
          color: #4ECDC4;
        }

        .slot-hint {
          font-size: 32rpx;
          color: #CCCCCC;
        }
      }
    }
  }

  .score-bar {
    display: flex;
    justify-content: space-between;
    width: 100%;
    padding: 24rpx 32rpx;
    background: #FFFFFF;
    border-radius: 24rpx;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);

    .score-text, .round-text {
      font-size: 32rpx;
      font-weight: bold;
      color: #4ECDC4;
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
</style>
