<template>
  <view class="music-page">
    <!-- 分类 -->
    <view class="categories">
      <view class="category-item" :class="{ active: currentCategory === 'songs' }" @click="switchCategory('songs')">
        <text>儿歌</text>
      </view>
      <view class="category-item" :class="{ active: currentCategory === 'stories' }" @click="switchCategory('stories')">
        <text>故事</text>
      </view>
      <view class="category-item" :class="{ active: currentCategory === 'poems' }" @click="switchCategory('poems')">
        <text>古诗</text>
      </view>
    </view>

    <!-- 内容列表 -->
    <view class="content-list">
      <view class="content-card" v-for="item in currentList" :key="item.id" @click="playItem(item)">
        <image class="content-cover" :src="item.cover" mode="aspectFill" />
        <view class="content-info">
          <text class="content-title">{{ item.title }}</text>
          <text class="content-desc">{{ item.desc }}</text>
        </view>
        <view class="play-btn">
          <text class="play-icon">▶</text>
        </view>
      </view>
    </view>

    <!-- 最近播放 -->
    <view class="recent-section">
      <text class="section-title">最近播放</text>
      <view class="recent-list">
        <view class="recent-item" v-for="item in recentPlayed" :key="item.id" @click="playItem(item)">
          <image class="recent-cover" :src="item.cover" mode="aspectFill" />
          <text class="recent-title">{{ item.title }}</text>
        </view>
        <view class="empty" v-if="recentPlayed.length === 0">
          <text>还没有播放记录哦~</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useUserStore } from '@/stores/user'

interface MusicItem {
  id: string
  title: string
  desc: string
  cover: string
  audio: string
  category: 'songs' | 'stories' | 'poems'
}

const userStore = useUserStore()

const currentCategory = ref<'songs' | 'stories' | 'poems'>('songs')
const recentPlayed = ref<MusicItem[]>([])

// 内容数据
const allItems = ref<MusicItem[]>([
  { id: '1', title: '两只老虎', desc: '经典儿歌', cover: '/static/images/music/song1.svg', audio: '/static/audio/song1.mp3', category: 'songs' },
  { id: '2', title: '小星星', desc: '温馨摇篮曲', cover: '/static/images/music/song2.svg', audio: '/static/audio/song2.mp3', category: 'songs' },
  { id: '3', title: '拔萝卜', desc: '互动儿歌', cover: '/static/images/music/song3.svg', audio: '/static/audio/song3.mp3', category: 'songs' },
  { id: '4', title: '小红帽的故事', desc: '童话故事', cover: '/static/images/music/story1.svg', audio: '/static/audio/story1.mp3', category: 'stories' },
  { id: '5', title: '三只小猪', desc: '励志故事', cover: '/static/images/music/story2.svg', audio: '/static/audio/story2.mp3', category: 'stories' },
  { id: '6', title: '咏鹅', desc: '骆宾王', cover: '/static/images/music/poem1.svg', audio: '/static/audio/poem1.mp3', category: 'poems' },
  { id: '7', title: '静夜思', desc: '李白', cover: '/static/images/music/poem2.svg', audio: '/static/audio/poem2.mp3', category: 'poems' }
])

const currentList = computed(() => allItems.value.filter(item => item.category === currentCategory.value))

function switchCategory(cat: 'songs' | 'stories' | 'poems') {
  currentCategory.value = cat
}

function playItem(item: MusicItem) {
  // 记录最近播放
  if (!recentPlayed.value.some(r => r.id === item.id)) {
    recentPlayed.value.unshift(item)
    if (recentPlayed.value.length > 5) {
      recentPlayed.value.pop()
    }
  }

  uni.navigateTo({
    url: `/pages/music/player?id=${item.id}&title=${encodeURIComponent(item.title)}&audio=${encodeURIComponent(item.audio)}`
  })

  userStore.addProgress('music', 5)
}
</script>

<style lang="scss" scoped>
.music-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #DDA0DD 0%, #FFF0FF 30%);
  padding: 32rpx;
  padding-bottom: 160rpx;

  .categories {
    display: flex;
    gap: 16rpx;
    margin-bottom: 32rpx;

    .category-item {
      padding: 16rpx 32rpx;
      background: #FFFFFF;
      border-radius: 24rpx;
      box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
      transition: all 0.3s ease;

      &.active {
        background: linear-gradient(135deg, #DDA0DD, #C77DFF);
        box-shadow: 0 4rpx 12rpx rgba(221, 160, 221, 0.3);

        text {
          color: #FFFFFF;
        }
      }

      text {
        font-size: 28rpx;
        color: #333333;
      }
    }
  }

  .content-list {
    margin-bottom: 32rpx;

    .content-card {
      display: flex;
      align-items: center;
      background: #FFFFFF;
      border-radius: 24rpx;
      padding: 16rpx;
      margin-bottom: 16rpx;
      box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);

      &:active {
        transform: scale(0.98);
      }

      .content-cover {
        width: 80rpx;
        height: 80rpx;
        border-radius: 16rpx;
      }

      .content-info {
        flex: 1;
        margin-left: 16rpx;

        .content-title {
          font-size: 32rpx;
          font-weight: bold;
          color: #333333;
        }

        .content-desc {
          font-size: 24rpx;
          color: #999999;
          margin-top: 8rpx;
        }
      }

      .play-btn {
        width: 48rpx;
        height: 48rpx;
        background: linear-gradient(135deg, #DDA0DD, #C77DFF);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;

        .play-icon {
          font-size: 24rpx;
          color: #FFFFFF;
        }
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
      display: flex;
      gap: 16rpx;
      flex-wrap: wrap;

      .recent-item {
        width: 120rpx;
        display: flex;
        flex-direction: column;
        align-items: center;

        .recent-cover {
          width: 80rpx;
          height: 80rpx;
          border-radius: 16rpx;
          margin-bottom: 8rpx;
        }

        .recent-title {
          font-size: 24rpx;
          color: #666666;
          text-align: center;
        }
      }

      .empty {
        width: 100%;
        text-align: center;
        padding: 32rpx;

        text {
          font-size: 28rpx;
          color: #999999;
        }
      }
    }
  }
}
</style>