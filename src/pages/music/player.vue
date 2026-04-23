<template>
  <view class="player-page">
    <!-- 播放器 -->
    <view class="player-area">
      <view class="cover-wrapper">
        <image class="cover-image" :src="coverImage" mode="aspectFill" :class="{ rotating: isPlaying }" />
        <view class="play-overlay" @click="togglePlay">
          <text class="play-icon">{{ isPlaying ? '⏸' : '▶' }}</text>
        </view>
      </view>

      <text class="song-title">{{ songTitle }}</text>
    </view>

    <!-- 进度条 -->
    <view class="progress-area">
      <text class="time-text">{{ formatTime(currentTime) }}</text>
      <view class="progress-bar">
        <view class="progress-fill" :style="{ width: progressWidth }"></view>
      </view>
      <text class="time-text">{{ formatTime(duration) }}</text>
    </view>

    <!-- 控制按钮 -->
    <view class="controls">
      <view class="control-btn" @click="prevSong">
        <text class="control-icon">⏮</text>
      </view>
      <view class="control-btn main-btn" @click="togglePlay">
        <text class="control-icon">{{ isPlaying ? '⏸' : '▶' }}</text>
      </view>
      <view class="control-btn" @click="nextSong">
        <text class="control-icon">⏭</text>
      </view>
    </view>

    <!-- 歌词/内容 -->
    <view class="lyrics-area">
      <text class="lyrics-text">{{ currentLyrics }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { formatTime } from '@/utils'

const songTitle = ref('小星星')
const coverImage = ref('/static/images/music/song2.svg')
const audioUrl = ref('/static/audio/song2.mp3')

const isPlaying = ref(false)
const currentTime = ref(0)
const duration = ref(180) // 模拟3分钟
const progressWidth = computed(() => `${(currentTime.value / duration.value) * 100}%`)

const currentLyrics = ref('一闪一闪亮晶晶，满天都是小星星...')

let audioContext: any = null
let timer: any = null

function togglePlay() {
  isPlaying.value = !isPlaying.value

  if (isPlaying.value) {
    startPlay()
  } else {
    stopPlay()
  }
}

function startPlay() {
  // 模拟播放进度
  timer = setInterval(() => {
    currentTime.value++
    if (currentTime.value >= duration.value) {
      currentTime.value = 0
      isPlaying.value = false
      clearInterval(timer)
    }
  }, 1000)
}

function stopPlay() {
  if (timer) {
    clearInterval(timer)
  }
}

function prevSong() {
  uni.showToast({ title: '上一首', icon: 'none' })
}

function nextSong() {
  uni.showToast({ title: '下一首', icon: 'none' })
}

onMounted(() => {
  // 获取页面参数
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1] as any
  const options = currentPage?.options || {}

  if (options.title) {
    songTitle.value = decodeURIComponent(options.title)
  }
  if (options.audio) {
    audioUrl.value = decodeURIComponent(options.audio)
  }
})

onUnmounted(() => {
  stopPlay()
})
</script>

<style lang="scss" scoped>
.player-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #DDA0DD 0%, #FFF0FF 30%);
  padding: 32rpx;
  display: flex;
  flex-direction: column;
  align-items: center;

  .player-area {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 64rpx;

    .cover-wrapper {
      width: 300rpx;
      height: 300rpx;
      border-radius: 50%;
      background: #FFFFFF;
      box-shadow: 0 16rpx 48rpx rgba(221, 160, 221, 0.4);
      position: relative;
      overflow: hidden;

      .cover-image {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        transition: transform 0.3s ease;

        &.rotating {
          animation: rotate 20s linear infinite;
        }
      }

      .play-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;

        &:active {
          background: rgba(0, 0, 0, 0.5);
        }

        .play-icon {
          font-size: 64rpx;
          color: #FFFFFF;
        }
      }
    }

    .song-title {
      font-size: 40rpx;
      font-weight: bold;
      color: #333333;
      margin-top: 32rpx;
    }
  }

  .progress-area {
    display: flex;
    align-items: center;
    gap: 16rpx;
    margin-top: 48rpx;
    width: 100%;
    padding: 0 32rpx;

    .time-text {
      font-size: 24rpx;
      color: #666666;
    }

    .progress-bar {
      flex: 1;
      height: 8rpx;
      background: #EEEEEE;
      border-radius: 4rpx;
      overflow: hidden;

      .progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #DDA0DD, #C77DFF);
        border-radius: 4rpx;
      }
    }
  }

  .controls {
    display: flex;
    gap: 48rpx;
    margin-top: 48rpx;

    .control-btn {
      width: 64rpx;
      height: 64rpx;
      background: #FFFFFF;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);

      &:active {
        transform: scale(0.9);
      }

      &.main-btn {
        width: 96rpx;
        height: 96rpx;
        background: linear-gradient(135deg, #DDA0DD, #C77DFF);
        box-shadow: 0 8rpx 24rpx rgba(221, 160, 221, 0.3);
      }

      .control-icon {
        font-size: 32rpx;
        color: #333333;
      }
    }

    .main-btn .control-icon {
      font-size: 48rpx;
      color: #FFFFFF;
    }
  }

  .lyrics-area {
    margin-top: 48rpx;
    padding: 32rpx;
    background: #FFFFFF;
    border-radius: 24rpx;
    width: 100%;

    .lyrics-text {
      font-size: 32rpx;
      color: #666666;
      text-align: center;
      line-height: 1.8;
    }
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>