<template>
  <view class="learn-page">
    <!-- 汉字展示 -->
    <view class="word-display">
      <view class="word-card" :class="{ learned: isLearned }">
        <text class="big-char">{{ currentWord.char }}</text>
        <text class="pinyin">{{ currentWord.pinyin }}</text>
      </view>
    </view>

    <!-- 操作按钮 -->
    <view class="actions">
      <view class="action-btn speak-btn" @click="playPinyin">
        <text class="btn-icon">🔊</text>
        <text class="btn-text">听发音</text>
      </view>
    </view>

    <!-- 学习控制 -->
    <view class="controls">
      <GameButton text="上一个" type="warning" size="medium" @click="prevWord" />
      <GameButton text="我学会了！" type="success" size="medium" @click="markLearned" />
      <GameButton text="下一个" type="primary" size="medium" @click="nextWord" />
    </view>

    <!-- 进度指示 -->
    <view class="progress-indicator">
      <text class="current-index">{{ currentIndex + 1 }}</text>
      <text class="separator">/</text>
      <text class="total-count">{{ totalWords }}</text>
    </view>

    <!-- 成功动画 -->
    <view class="success-overlay" v-if="showSuccess">
      <text class="success-icon">🎉</text>
      <text class="success-text">太棒了！</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { GameButton } from '@/components/common'
import { playSound, playVoice, delay } from '@/utils'

interface Word {
  char: string
  pinyin: string
}

const userStore = useUserStore()

// 汉字列表
const wordList = ref<Word[]>([
  { char: '一', pinyin: 'yī' },
  { char: '二', pinyin: 'èr' },
  { char: '三', pinyin: 'sān' },
  { char: '四', pinyin: 'sì' },
  { char: '五', pinyin: 'wǔ' },
  { char: '六', pinyin: 'liù' },
  { char: '七', pinyin: 'qī' },
  { char: '八', pinyin: 'bā' },
  { char: '九', pinyin: 'jiǔ' },
  { char: '十', pinyin: 'shí' }
])

const currentIndex = ref(0)
const learnedSet = ref<Set<string>>(new Set())
const showSuccess = ref(false)

const currentWord = computed(() => wordList.value[currentIndex.value])
const totalWords = computed(() => wordList.value.length)
const isLearned = computed(() => learnedSet.value.has(currentWord.value.char))

// 播放发音
function playPinyin() {
  playSound('click')
  playVoice(`${currentWord.value.char}，${currentWord.value.pinyin}`)
}

// 上一个
function prevWord() {
  if (currentIndex.value > 0) {
    currentIndex.value--
    playSound('click')
  }
}

// 下一个
function nextWord() {
  if (currentIndex.value < wordList.value.length - 1) {
    currentIndex.value++
    playSound('click')
  } else {
    // 学习完成
    playSound('complete')
    uni.showToast({
      title: '学习完成！',
      icon: 'success'
    })
    userStore.addProgress('reading', 10)
    userStore.completeTodayStudy()
  }
}

// 标记学会
async function markLearned() {
  learnedSet.value.add(currentWord.value.char)
  playSound('success')
  showSuccess.value = true
  await delay(1500)
  showSuccess.value = false
  // 自动跳到下一个
  nextWord()
}

onMounted(() => {
  // 加载已学会的汉字
  const saved = uni.getStorageSync('learnedWords')
  if (saved) {
    learnedSet.value = new Set(JSON.parse(saved))
  }
})
</script>

<style lang="scss" scoped>
.learn-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #FF6B6B 0%, #FFF0F0 30%);
  padding: 32rpx;
  display: flex;
  flex-direction: column;
  align-items: center;

  .word-display {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;

    .word-card {
      background: #FFFFFF;
      border-radius: 48rpx;
      padding: 64rpx 96rpx;
      display: flex;
      flex-direction: column;
      align-items: center;
      box-shadow: 0 16rpx 48rpx rgba(255, 107, 107, 0.3);
      transition: all 0.3s ease;

      &.learned {
        background: #E8F5E9;
        box-shadow: 0 16rpx 48rpx rgba(168, 230, 207, 0.3);
      }

      .big-char {
        font-size: 160rpx;
        font-weight: bold;
        color: #333333;
      }

      .pinyin {
        font-size: 48rpx;
        color: #FF6B6B;
        margin-top: 32rpx;
      }
    }
  }

  .actions {
    margin-bottom: 48rpx;

    .action-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16rpx;
      padding: 24rpx 48rpx;
      background: #FFFFFF;
      border-radius: 32rpx;
      box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);

      &:active {
        transform: scale(0.95);
      }

      .btn-icon {
        font-size: 48rpx;
      }

      .btn-text {
        font-size: 32rpx;
        color: #333333;
      }
    }
  }

  .controls {
    display: flex;
    gap: 24rpx;
    margin-bottom: 32rpx;
  }

  .progress-indicator {
    display: flex;
    align-items: center;
    gap: 8rpx;

    text {
      font-size: 32rpx;
      color: #666666;
    }

    .current-index {
      color: #FF6B6B;
      font-weight: bold;
    }
  }

  .success-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.9);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 100;
    animation: fadeIn 0.3s ease;

    .success-icon {
      font-size: 160rpx;
    }

    .success-text {
      font-size: 48rpx;
      font-weight: bold;
      color: #FF6B6B;
      margin-top: 32rpx;
    }
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>