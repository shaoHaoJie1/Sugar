<template>
  <view class="reading-page">
    <!-- 学习进度 -->
    <view class="progress-header">
      <text class="progress-text">已认识 {{ learnedCount }} 个汉字</text>
      <view class="progress-bar">
        <view class="progress-fill" :style="{ width: progressWidth }"></view>
      </view>
    </view>

    <!-- 学习类别 -->
    <view class="categories">
      <view class="category-card" v-for="cat in categories" :key="cat.id" @click="selectCategory(cat)">
        <image class="cat-icon" :src="cat.icon" mode="aspectFit" />
        <text class="cat-name">{{ cat.name }}</text>
        <text class="cat-count">{{ cat.words.length }}个</text>
      </view>
    </view>

    <!-- 推荐学习 -->
    <view class="recommend-section">
      <text class="section-title">今日学习</text>
      <view class="word-preview">
        <view class="word-card" v-for="word in recommendWords" :key="word.char" @click="learnWord(word)">
          <text class="word-char">{{ word.char }}</text>
          <text class="word-pinyin">{{ word.pinyin }}</text>
        </view>
      </view>
      <GameButton text="开始学习" type="primary" size="large" @click="startLearning" />
    </view>

    <!-- 已学汉字 -->
    <view class="learned-section">
      <text class="section-title">已学会的汉字</text>
      <view class="learned-grid">
        <view class="learned-item" v-for="word in learnedWords" :key="word.char">
          <text class="learned-char">{{ word.char }}</text>
        </view>
        <view class="learned-empty" v-if="learnedWords.length === 0">
          <text>还没有学会汉字哦~</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useUserStore } from '@/stores/user'
import { GameButton } from '@/components/common'
import { randomSelect } from '@/utils'

// 汉字数据
interface Word {
  char: string
  pinyin: string
  audio?: string
  image?: string
}

interface Category {
  id: string
  name: string
  icon: string
  words: Word[]
}

const userStore = useUserStore()

// 类别数据
const categories = ref<Category[]>([
  {
    id: 'numbers',
    name: '数字',
    icon: '/static/images/reading/numbers.svg',
    words: [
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
    ]
  },
  {
    id: 'colors',
    name: '颜色',
    icon: '/static/images/reading/colors.svg',
    words: [
      { char: '红', pinyin: 'hóng' },
      { char: '黄', pinyin: 'huáng' },
      { char: '蓝', pinyin: 'lán' },
      { char: '绿', pinyin: 'lǜ' },
      { char: '白', pinyin: 'bái' },
      { char: '黑', pinyin: 'hēi' }
    ]
  },
  {
    id: 'animals',
    name: '动物',
    icon: '/static/images/reading/animals.svg',
    words: [
      { char: '猫', pinyin: 'māo' },
      { char: '狗', pinyin: 'gǒu' },
      { char: '鸟', pinyin: 'niǎo' },
      { char: '鱼', pinyin: 'yú' },
      { char: '兔', pinyin: 'tù' }
    ]
  },
  {
    id: 'family',
    name: '家人',
    icon: '/static/images/reading/family.svg',
    words: [
      { char: '爸', pinyin: 'bà' },
      { char: '妈', pinyin: 'mā' },
      { char: '哥', pinyin: 'gē' },
      { char: '姐', pinyin: 'jiě' }
    ]
  }
])

// 已学会的汉字
const learnedWords = ref<Word[]>([])

// 今日推荐
const recommendWords = computed(() => {
  const allWords = categories.value.flatMap(c => c.words)
  const unlearned = allWords.filter(w => !learnedWords.value.some(l => l.char === w.char))
  return randomSelect(unlearned.length > 0 ? unlearned : allWords, 4)
})

// 学习数量
const learnedCount = computed(() => learnedWords.value.length)
const totalWords = computed(() => categories.value.reduce((sum, c) => sum + c.words.length, 0))
const progressWidth = computed(() => `${(learnedCount.value / totalWords.value) * 100}%`)

// 选择类别
function selectCategory(cat: Category) {
  uni.navigateTo({
    url: `/pages/reading/learn?category=${cat.id}`
  })
}

// 学习汉字
function learnWord(word: Word) {
  uni.navigateTo({
    url: `/pages/reading/learn?char=${word.char}`
  })
}

// 开始学习
function startLearning() {
  uni.navigateTo({
    url: '/pages/reading/learn'
  })
}
</script>

<style lang="scss" scoped>
.reading-page {
  min-height: 100vh;
  background: #FFF0F0;
  padding: 32rpx;
  padding-bottom: 160rpx;

  .progress-header {
    background: #FFFFFF;
    border-radius: 32rpx;
    padding: 24rpx 32rpx;
    margin-bottom: 32rpx;
    box-shadow: 0 8rpx 24rpx rgba(255, 107, 107, 0.2);

    .progress-text {
      font-size: 28rpx;
      color: #666666;
      margin-bottom: 16rpx;
    }

    .progress-bar {
      height: 16rpx;
      background: #EEEEEE;
      border-radius: 8rpx;
      overflow: hidden;

      .progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #FF6B6B, #FFB347);
        border-radius: 8rpx;
        transition: width 0.5s ease;
      }
    }
  }

  .categories {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24rpx;
    margin-bottom: 32rpx;

    .category-card {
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

      .cat-icon {
        width: 80rpx;
        height: 80rpx;
        margin-bottom: 16rpx;
      }

      .cat-name {
        font-size: 32rpx;
        font-weight: bold;
        color: #333333;
      }

      .cat-count {
        font-size: 24rpx;
        color: #999999;
        margin-top: 8rpx;
      }
    }
  }

  .recommend-section {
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

    .word-preview {
      display: flex;
      justify-content: space-around;
      margin-bottom: 32rpx;

      .word-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 16rpx 24rpx;
        background: #FFF0F0;
        border-radius: 24rpx;
        transition: transform 0.3s ease;

        &:active {
          transform: scale(0.95);
        }

        .word-char {
          font-size: 56rpx;
          font-weight: bold;
          color: #FF6B6B;
        }

        .word-pinyin {
          font-size: 24rpx;
          color: #666666;
          margin-top: 8rpx;
        }
      }
    }
  }

  .learned-section {
    .section-title {
      font-size: 32rpx;
      font-weight: bold;
      color: #333333;
      margin-bottom: 24rpx;
    }

    .learned-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 16rpx;
      background: #FFFFFF;
      border-radius: 32rpx;
      padding: 32rpx;

      .learned-item {
        display: flex;
        align-items: center;
        justify-content: center;
        background: #FFF0F0;
        border-radius: 16rpx;
        padding: 16rpx;

        .learned-char {
          font-size: 40rpx;
          font-weight: bold;
          color: #FF6B6B;
        }
      }

      .learned-empty {
        grid-column: 1 / -1;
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