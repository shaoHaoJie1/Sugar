<template>
  <view class="home-page">
    <!-- 顶部欢迎区 -->
    <view class="welcome-section">
      <view class="avatar-area">
        <image class="avatar" src="/static/images/avatar.svg" mode="aspectFill" />
      </view>
      <view class="welcome-text">
        <text class="greeting">Hi，{{ userInfo.name }}！</text>
        <text class="sub-greeting">今天想学什么呢？</text>
      </view>
      <view class="study-info">
        <text class="days">已学习 {{ studyDays }} 天</text>
        <view class="streak" v-if="studyDays >= 3">
          <text class="fire">🔥</text>
          <text>连续{{ studyDays }}天</text>
        </view>
      </view>
    </view>

    <!-- 学习进度总览 -->
    <view class="progress-section">
      <text class="section-title">学习进度</text>
      <view class="progress-ring">
        <text class="progress-value">{{ totalProgress }}%</text>
        <text class="progress-label">总进度</text>
      </view>
    </view>

    <!-- 四大模块入口 -->
    <view class="modules-section">
      <ModuleCard
        title="识字认字"
        desc="认识汉字，学习发音"
        icon="/static/images/reading/icon.svg"
        bgColor="#FFF0F0"
        :progress="progress.reading"
        progressColor="#FF6B6B"
        showProgress
        badge="NEW"
        @click="goTo('/pages/reading/index')"
      />
      <ModuleCard
        title="数学启蒙"
        desc="数字认知，加减运算"
        icon="/static/images/math/icon.svg"
        bgColor="#F0FFF8"
        :progress="progress.math"
        progressColor="#4ECDC4"
        showProgress
        @click="goTo('/pages/math/index')"
      />
      <ModuleCard
        title="益智游戏"
        desc="拼图游戏，找不同"
        icon="/static/images/puzzle/icon.svg"
        bgColor="#F0FFF0"
        :progress="progress.puzzle"
        progressColor="#A8E6CF"
        showProgress
        @click="goTo('/pages/puzzle/index')"
      />
      <ModuleCard
        title="音乐动画"
        desc="儿歌欣赏，动画故事"
        icon="/static/images/music/icon.svg"
        bgColor="#FFF0FF"
        :progress="progress.music"
        progressColor="#DDA0DD"
        showProgress
        @click="goTo('/pages/music/index')"
      />
    </view>

    <!-- 每日推荐 -->
    <view class="recommend-section">
      <text class="section-title">今日推荐</text>
      <view class="recommend-card">
        <image class="recommend-icon" src="/static/images/recommend.svg" mode="aspectFit" />
        <view class="recommend-content">
          <text class="recommend-title">学写数字 1-10</text>
          <text class="recommend-desc">适合{{ userInfo.age }}岁小朋友</text>
        </view>
        <GameButton text="开始学习" type="secondary" size="small" @click="startRecommend" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '@/stores/user'
import { ModuleCard, GameButton } from '@/components/common'

const userStore = useUserStore()

const userInfo = computed(() => userStore.userInfo)
const studyDays = computed(() => userStore.studyDays)
const progress = computed(() => userStore.progress)
const totalProgress = computed(() => userStore.totalProgress)

function goTo(url: string) {
  uni.navigateTo({ url })
}

function startRecommend() {
  uni.navigateTo({ url: '/pages/math/numbers' })
}
</script>

<style lang="scss" scoped>
.home-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #FFE66D 0%, #FFF9E6 30%);
  padding: 32rpx;
  padding-bottom: 160rpx; // 为底部导航留空间

  .welcome-section {
    display: flex;
    align-items: center;
    margin-bottom: 32rpx;

    .avatar-area {
      width: 96rpx;
      height: 96rpx;
      border-radius: 50%;
      background: #FFFFFF;
      box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.12);
      overflow: hidden;
      margin-right: 24rpx;

      .avatar {
        width: 100%;
        height: 100%;
      }
    }

    .welcome-text {
      flex: 1;

      .greeting {
        font-size: 40rpx;
        font-weight: bold;
        color: #333333;
      }

      .sub-greeting {
        font-size: 28rpx;
        color: #666666;
        margin-top: 8rpx;
      }
    }

    .study-info {
      display: flex;
      flex-direction: column;
      align-items: flex-end;

      .days {
        font-size: 28rpx;
        color: #666666;
      }

      .streak {
        display: flex;
        align-items: center;
        gap: 4rpx;
        background: linear-gradient(135deg, #FFB347, #FF6B6B);
        padding: 8rpx 16rpx;
        border-radius: 16rpx;
        margin-top: 8rpx;

        .fire {
          font-size: 24rpx;
        }

        text {
          font-size: 24rpx;
          color: #FFFFFF;
        }
      }
    }
  }

  .progress-section {
    background: #FFFFFF;
    border-radius: 32rpx;
    padding: 32rpx;
    margin-bottom: 32rpx;
    box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);

    .section-title {
      font-size: 32rpx;
      font-weight: bold;
      color: #333333;
      margin-bottom: 24rpx;
    }

    .progress-ring {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;

      .progress-value {
        font-size: 64rpx;
        font-weight: bold;
        color: #FF6B6B;
      }

      .progress-label {
        font-size: 28rpx;
        color: #999999;
      }
    }
  }

  .modules-section {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24rpx;
    margin-bottom: 32rpx;
  }

  .recommend-section {
    .section-title {
      font-size: 32rpx;
      font-weight: bold;
      color: #333333;
      margin-bottom: 24rpx;
    }

    .recommend-card {
      background: #FFFFFF;
      border-radius: 32rpx;
      padding: 24rpx;
      display: flex;
      align-items: center;
      gap: 24rpx;
      box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);

      .recommend-icon {
        width: 80rpx;
        height: 80rpx;
      }

      .recommend-content {
        flex: 1;

        .recommend-title {
          font-size: 32rpx;
          font-weight: bold;
          color: #333333;
        }

        .recommend-desc {
          font-size: 28rpx;
          color: #999999;
          margin-top: 8rpx;
        }
      }
    }
  }
}
</style>