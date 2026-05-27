<template>
  <view class="puzzle-page">
    <!-- 游戏选择 -->
    <view class="game-options">
      <view class="game-card" @click="goJigsaw">
        <image class="game-icon" src="/static/images/puzzle/jigsaw.svg" mode="aspectFit" />
        <text class="game-title">拼图游戏</text>
        <text class="game-desc">拼出完整图案</text>
        <view class="game-badge">热门</view>
      </view>

      <view class="game-card" @click="goDifference">
        <image class="game-icon" src="/static/images/puzzle/difference.svg" mode="aspectFit" />
        <text class="game-title">找不同</text>
        <text class="game-desc">发现隐藏的差异</text>
      </view>

      <view class="game-card" @click="goMemory">
        <image class="game-icon" src="/static/images/puzzle/memory.svg" mode="aspectFit" />
        <text class="game-title">记忆配对</text>
        <text class="game-desc">记住并配对</text>
      </view>

      <view class="game-card" @click="goColoring">
        <image class="game-icon" src="/static/images/puzzle/coloring.svg" mode="aspectFit" />
        <text class="game-title">涂色画板</text>
        <text class="game-desc">发挥创意</text>
      </view>
    </view>

    <!-- 最近成绩 -->
    <view class="recent-section">
      <text class="section-title">最近成绩</text>
      <view class="recent-list">
        <view class="recent-item" v-for="record in recentRecords" :key="record.id">
          <text class="game-name">{{ record.game }}</text>
          <view class="game-stars">
            <text class="star" v-for="i in 5" :key="i">{{ i <= record.stars ? '★' : '☆' }}</text>
          </view>
        </view>
        <view class="empty" v-if="recentRecords.length === 0">
          <text>还没有游戏记录哦~</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface GameRecord {
  id: string
  game: string
  stars: number
}

const recentRecords = ref<GameRecord[]>([])

function goJigsaw() {
  uni.navigateTo({ url: '/pages/puzzle/jigsaw' })
}

function goDifference() {
  uni.navigateTo({ url: '/pages/puzzle/difference' })
}

function goMemory() {
  uni.navigateTo({ url: '/pages/puzzle/memory' })
}

function goColoring() {
  uni.navigateTo({ url: '/pages/puzzle/coloring' })
}
</script>

<style lang="scss" scoped>
.puzzle-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #A8E6CF 0%, #F0FFF0 30%);
  padding: 32rpx;
  padding-bottom: 160rpx;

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
      position: relative;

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

      .game-badge {
        position: absolute;
        top: 16rpx;
        right: 16rpx;
        background: linear-gradient(135deg, #FFB347, #FF6B6B);
        color: #FFFFFF;
        font-size: 22rpx;
        padding: 6rpx 12rpx;
        border-radius: 12rpx;
      }
    }
  }

  .recent-section {
    .section-title {
      font-size: 32rpx;
      font-weight: bold;
      color: #333333;
      margin-bottom: 24rpx;
    }

    .recent-list {
      background: #FFFFFF;
      border-radius: 32rpx;
      padding: 24rpx;

      .recent-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16rpx 0;
        border-bottom: 1rpx solid #EEEEEE;

        &:last-child {
          border-bottom: none;
        }

        .game-name {
          font-size: 28rpx;
          color: #333333;
        }

        .game-stars {
          .star {
            font-size: 24rpx;
            color: #FFE66D;
          }
        }
      }

      .empty {
        text-align: center;
        padding: 48rpx;
        text {
          font-size: 28rpx;
          color: #999999;
        }
      }
    }
  }
}
</style>