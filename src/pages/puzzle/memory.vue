<template>
  <view class="memory-page">
    <!-- 顶部信息 -->
    <view class="info-bar">
      <view class="info-item">
        <text class="info-label">步数</text>
        <text class="info-value">{{ steps }}</text>
      </view>
      <view class="info-item">
        <text class="info-label">配对</text>
        <text class="info-value">{{ matchedPairs }} / {{ totalPairs }}</text>
      </view>
      <view class="info-item">
        <text class="info-label">用时</text>
        <text class="info-value">{{ formatTime(elapsed) }}</text>
      </view>
    </view>

    <!-- 卡片网格 -->
    <view class="card-grid">
      <view
        class="memory-card"
        v-for="(card, index) in cards"
        :key="card.id"
        :class="{ flipped: card.flipped || card.matched, matched: card.matched }"
        @click="flipCard(index)"
      >
        <view class="card-inner">
          <view class="card-front">
            <text class="card-question">?</text>
          </view>
          <view class="card-back">
            <text class="card-emoji">{{ card.emoji }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 重新开始 -->
    <view class="actions">
      <GameButton text="重新开始" type="secondary" size="medium" @click="resetGame" />
    </view>

    <!-- 完成动画 -->
    <view class="success-overlay" v-if="completed">
      <text class="success-icon">🎉</text>
      <text class="success-text">全部配对！</text>
      <view class="stars">
        <text class="star" v-for="i in 5" :key="i">{{ i <= earnedStars ? '★' : '☆' }}</text>
      </view>
      <text class="stats-text">用了 {{ steps }} 步，耗时 {{ formatTime(elapsed) }}</text>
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

interface Card {
  id: number
  emoji: string
  pairId: number
  flipped: boolean
  matched: boolean
}

const emojis = ['🐱', '🐶', '🐦', '🐟', '🐰', '🦊', '🐻', '🐼']

const cards = ref<Card[]>([])
const steps = ref(0)
const elapsed = ref(0)
const completed = ref(false)
const flippedIndices = ref<number[]>([])
const isProcessing = ref(false)
let timer: ReturnType<typeof setInterval> | null = null

const totalPairs = computed(() => emojis.length)
const matchedPairs = computed(() => cards.value.filter(c => c.matched).length / 2)
const earnedStars = computed(() => {
  if (steps.value <= totalPairs.value + 2) return 5
  if (steps.value <= totalPairs.value + 5) return 4
  if (steps.value <= totalPairs.value + 10) return 3
  if (steps.value <= totalPairs.value + 16) return 2
  return 1
})

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

function initGame() {
  const deck: Card[] = []
  emojis.forEach((emoji, i) => {
    deck.push({ id: i * 2, emoji, pairId: i, flipped: false, matched: false })
    deck.push({ id: i * 2 + 1, emoji, pairId: i, flipped: false, matched: false })
  })

  cards.value = shuffle(deck)
  steps.value = 0
  elapsed.value = 0
  completed.value = false
  flippedIndices.value = []
  isProcessing.value = false

  if (timer) clearInterval(timer)
  timer = setInterval(() => {
    if (!completed.value) elapsed.value++
  }, 1000)
}

function flipCard(index: number) {
  if (isProcessing.value) return
  if (cards.value[index].flipped) return
  if (cards.value[index].matched) return
  if (flippedIndices.value.length >= 2) return

  cards.value[index].flipped = true
  flippedIndices.value.push(index)
  playSound('click')

  if (flippedIndices.value.length === 2) {
    steps.value++
    isProcessing.value = true

    const [i1, i2] = flippedIndices.value
    const c1 = cards.value[i1]
    const c2 = cards.value[i2]

    if (c1.pairId === c2.pairId) {
      c1.matched = true
      c2.matched = true
      playSound('success')
      flippedIndices.value = []
      isProcessing.value = false

      if (cards.value.every(c => c.matched)) {
        completed.value = true
        if (timer) clearInterval(timer)
        playSound('complete')
        userStore.addProgress('puzzle', 5)
        userStore.completeTodayStudy()
      }
    } else {
      setTimeout(() => {
        c1.flipped = false
        c2.flipped = false
        flippedIndices.value = []
        isProcessing.value = false
      }, 800)
    }
  }
}

function resetGame() {
  initGame()
}

initGame()
</script>

<style lang="scss" scoped>
.memory-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #A8E6CF 0%, #F0FFF0 30%);
  padding: 32rpx;
  display: flex;
  flex-direction: column;
  align-items: center;

  .info-bar {
    display: flex;
    justify-content: space-around;
    width: 100%;
    background: #FFFFFF;
    border-radius: 32rpx;
    padding: 24rpx;
    margin-bottom: 32rpx;
    box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);

    .info-item {
      display: flex;
      flex-direction: column;
      align-items: center;

      .info-label {
        font-size: 24rpx;
        color: #999999;
      }

      .info-value {
        font-size: 36rpx;
        font-weight: bold;
        color: #A8E6CF;
        margin-top: 4rpx;
      }
    }
  }

  .card-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16rpx;
    width: 100%;
    max-width: 600rpx;
    margin-bottom: 32rpx;

    .memory-card {
      aspect-ratio: 1;
      perspective: 800rpx;
      cursor: pointer;

      .card-inner {
        position: relative;
        width: 100%;
        height: 100%;
        transition: transform 0.5s ease;
        transform-style: preserve-3d;

        .card-front, .card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          border-radius: 24rpx;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .card-front {
          background: linear-gradient(135deg, #A8E6CF, #88D8B0);
          box-shadow: 0 4rpx 12rpx rgba(168, 230, 207, 0.4);

          .card-question {
            font-size: 56rpx;
            font-weight: bold;
            color: #FFFFFF;
          }
        }

        .card-back {
          background: #FFFFFF;
          box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
          transform: rotateY(180deg);

          .card-emoji {
            font-size: 64rpx;
          }
        }
      }

      &.flipped .card-inner {
        transform: rotateY(180deg);
      }

      &.matched .card-inner .card-back {
        background: #E8F5E9;
        box-shadow: 0 4rpx 12rpx rgba(168, 230, 207, 0.4);
      }
    }
  }

  .actions {
    margin-bottom: 32rpx;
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
    }

    .stars {
      margin: 24rpx 0;

      .star {
        font-size: 56rpx;
        color: #FFE66D;
        margin: 0 8rpx;
      }
    }

    .stats-text {
      font-size: 28rpx;
      color: #666666;
      margin-bottom: 48rpx;
    }
  }
}
</style>
