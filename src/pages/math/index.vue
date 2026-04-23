<template>
  <view class="math-page">
    <!-- 学习进度 -->
    <view class="progress-header">
      <text class="progress-text">数学小达人</text>
      <view class="progress-bar">
        <view class="progress-fill" :style="{ width: progressWidth }"></view>
      </view>
    </view>

    <!-- 游戏选择 -->
    <view class="game-options">
      <view class="game-card" @click="goNumbers">
        <image class="game-icon" src="/static/images/math/numbers.svg" mode="aspectFit" />
        <text class="game-title">数字认知</text>
        <text class="game-desc">认识1-10</text>
        <view class="game-stars">
          <text class="star" v-for="i in 5" :key="i">{{ i <= numberStars ? '★' : '☆' }}</text>
        </view>
      </view>

      <view class="game-card" @click="goAddition">
        <image class="game-icon" src="/static/images/math/addition.svg" mode="aspectFit" />
        <text class="game-title">加减运算</text>
        <text class="game-desc">10以内加减法</text>
        <view class="game-stars">
          <text class="star" v-for="i in 5" :key="i">{{ i <= additionStars ? '★' : '☆' }}</text>
        </view>
      </view>

      <view class="game-card" @click="goCompare">
        <image class="game-icon" src="/static/images/math/compare.svg" mode="aspectFit" />
        <text class="game-title">大小比较</text>
        <text class="game-desc">比大小、比多少</text>
        <view class="game-stars">
          <text class="star" v-for="i in 5" :key="i">{{ i <= compareStars ? '★' : '☆' }}</text>
        </view>
      </view>

      <view class="game-card" @click="goShape">
        <image class="game-icon" src="/static/images/math/shape.svg" mode="aspectFit" />
        <text class="game-title">图形认知</text>
        <text class="game-desc">认识基本图形</text>
        <view class="game-stars">
          <text class="star" v-for="i in 5" :key="i">{{ i <= shapeStars ? '★' : '☆' }}</text>
        </view>
      </view>
    </view>

    <!-- 今日挑战 -->
    <view class="challenge-section">
      <text class="section-title">今日挑战</text>
      <view class="challenge-card">
        <text class="challenge-question">{{ challengeQuestion }}</text>
        <GameButton text="开始挑战" type="secondary" size="medium" @click="startChallenge" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useUserStore } from '@/stores/user'
import { GameButton } from '@/components/common'
import { randomInt } from '@/utils'

const userStore = useUserStore()

// 各模块星级
const numberStars = ref(0)
const additionStars = ref(0)
const compareStars = ref(0)
const shapeStars = ref(0)

// 进度
const totalStars = computed(() => numberStars.value + additionStars.value + compareStars.value + shapeStars.value)
const progressWidth = computed(() => `${(totalStars.value / 20) * 100}%`)

// 今日挑战
const challengeQuestion = ref('3 + 2 = ?')

function generateChallenge() {
  const a = randomInt(1, 5)
  const b = randomInt(1, 5)
  const isAdd = Math.random() > 0.5
  if (isAdd) {
    challengeQuestion.value = `${a} + ${b} = ?`
  } else {
    challengeQuestion.value = `${a + b} - ${a} = ?`
  }
}

function goNumbers() {
  uni.navigateTo({ url: '/pages/math/numbers' })
}

function goAddition() {
  uni.navigateTo({ url: '/pages/math/addition' })
}

function goCompare() {
  uni.showToast({ title: '即将上线', icon: 'none' })
}

function goShape() {
  uni.showToast({ title: '即将上线', icon: 'none' })
}

function startChallenge() {
  goAddition()
}

generateChallenge()
</script>

<style lang="scss" scoped>
.math-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #4ECDC4 0%, #F0FFF8 30%);
  padding: 32rpx;
  padding-bottom: 160rpx;

  .progress-header {
    background: #FFFFFF;
    border-radius: 32rpx;
    padding: 24rpx 32rpx;
    margin-bottom: 32rpx;
    box-shadow: 0 8rpx 24rpx rgba(78, 205, 196, 0.2);

    .progress-text {
      font-size: 32rpx;
      font-weight: bold;
      color: #333333;
      margin-bottom: 16rpx;
    }

    .progress-bar {
      height: 16rpx;
      background: #EEEEEE;
      border-radius: 8rpx;
      overflow: hidden;

      .progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #4ECDC4, #44A08D);
        border-radius: 8rpx;
      }
    }
  }

  .game-options {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24rpx;
    margin-bottom: 32rpx;

    .game-card {
      background: #FFFFFF;
      border-radius: 32rpx;
      padding: 24rpx;
      display: flex;
      flex-direction: column;
      align-items: center;
      box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);
      transition: transform 0.3s ease;

      &:active {
        transform: scale(0.95);
      }

      .game-icon {
        width: 80rpx;
        height: 80rpx;
        margin-bottom: 16rpx;
      }

      .game-title {
        font-size: 32rpx;
        font-weight: bold;
        color: #333333;
      }

      .game-desc {
        font-size: 24rpx;
        color: #999999;
        margin-top: 8rpx;
      }

      .game-stars {
        margin-top: 16rpx;
        display: flex;
        gap: 4rpx;

        .star {
          font-size: 24rpx;
          color: #FFE66D;
        }
      }
    }
  }

  .challenge-section {
    .section-title {
      font-size: 32rpx;
      font-weight: bold;
      color: #333333;
      margin-bottom: 24rpx;
    }

    .challenge-card {
      background: #FFFFFF;
      border-radius: 32rpx;
      padding: 32rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;
      box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);

      .challenge-question {
        font-size: 48rpx;
        font-weight: bold;
        color: #4ECDC4;
      }
    }
  }
}
</style>