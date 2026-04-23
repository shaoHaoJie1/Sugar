<template>
  <view class="addition-page">
    <!-- 题目区域 -->
    <view class="question-area">
      <view class="question-card">
        <text class="question-text">{{ questionText }}</text>
      </view>

      <!-- 答案选项 -->
      <view class="answer-options">
        <view
          class="answer-btn"
          v-for="option in options"
          :key="option"
          :class="{ correct: selectedAnswer === option && option === answer, wrong: selectedAnswer === option && option !== answer }"
          @click="selectAnswer(option)"
        >
          <text class="answer-text">{{ option }}</text>
        </view>
      </view>
    </view>

    <!-- 计分板 -->
    <view class="score-board">
      <text class="score">得分：{{ score }}</text>
      <text class="round">第 {{ round }} 题</text>
    </view>

    <!-- 操作按钮 -->
    <view class="actions">
      <GameButton text="下一题" type="primary" size="large" @click="nextQuestion" v-if="answered" />
    </view>

    <!-- 成功/失败动画 -->
    <view class="result-overlay" v-if="showResult">
      <text class="result-icon">{{ isCorrect ? '🎉' : '😅' }}</text>
      <text class="result-text">{{ isCorrect ? '答对了！' : '再试试吧' }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { GameButton } from '@/components/common'
import { playSound, delay, randomInt, shuffle } from '@/utils'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

const num1 = ref(0)
const num2 = ref(0)
const answer = ref(0)
const options = ref<number[]>([])
const selectedAnswer = ref<number | null>(null)
const answered = ref(false)
const score = ref(0)
const round = ref(1)
const showResult = ref(false)
const isCorrect = ref(false)

const questionText = computed(() => `${num1.value} + ${num2.value} = ?`)

function generateQuestion() {
  num1.value = randomInt(1, 5)
  num2.value = randomInt(1, 5)
  answer.value = num1.value + num2.value

  // 生成选项
  const opts = [answer.value]
  while (opts.length < 4) {
    const opt = randomInt(1, 10)
    if (!opts.includes(opt)) {
      opts.push(opt)
    }
  }
  options.value = shuffle(opts)

  selectedAnswer.value = null
  answered.value = false
}

async function selectAnswer(opt: number) {
  if (answered.value) return

  selectedAnswer.value = opt
  answered.value = true
  isCorrect.value = opt === answer.value

  showResult.value = true
  if (isCorrect.value) {
    score.value += 10
    playSound('success')
  } else {
    playSound('error')
  }

  await delay(1500)
  showResult.value = false

  // 每答对5题更新进度
  if (isCorrect.value && score.value % 50 === 0) {
    userStore.addProgress('math', 5)
  }
}

function nextQuestion() {
  round.value++
  generateQuestion()
  playSound('click')

  if (round.value > 10) {
    playSound('complete')
    uni.showToast({ title: `完成！得分：${score.value}`, icon: 'success' })
    userStore.completeTodayStudy()
  }
}

// 初始化
generateQuestion()
</script>

<style lang="scss" scoped>
.addition-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #4ECDC4 0%, #F0FFF8 30%);
  padding: 32rpx;
  display: flex;
  flex-direction: column;
  align-items: center;

  .question-area {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    .question-card {
      background: #FFFFFF;
      border-radius: 48rpx;
      padding: 48rpx 96rpx;
      box-shadow: 0 16rpx 48rpx rgba(78, 205, 196, 0.3);
      margin-bottom: 48rpx;

      .question-text {
        font-size: 72rpx;
        font-weight: bold;
        color: #333333;
      }
    }

    .answer-options {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24rpx;

      .answer-btn {
        width: 160rpx;
        height: 160rpx;
        background: #FFFFFF;
        border-radius: 32rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
        transition: all 0.3s ease;

        &:active {
          transform: scale(0.92);
        }

        &.correct {
          background: #A8E6CF;
          box-shadow: 0 8rpx 24rpx rgba(168, 230, 207, 0.4);
        }

        &.wrong {
          background: #FF8A80;
          box-shadow: 0 8rpx 24rpx rgba(255, 138, 128, 0.4);
        }

        .answer-text {
          font-size: 56rpx;
          font-weight: bold;
          color: #333333;
        }
      }
    }
  }

  .score-board {
    display: flex;
    justify-content: space-between;
    width: 100%;
    padding: 32rpx;
    background: #FFFFFF;
    border-radius: 24rpx;
    margin-bottom: 32rpx;

    .score, .round {
      font-size: 32rpx;
      color: #4ECDC4;
      font-weight: bold;
    }
  }

  .actions {
    margin-bottom: 32rpx;
  }

  .result-overlay {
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

    .result-icon {
      font-size: 160rpx;
    }

    .result-text {
      font-size: 48rpx;
      font-weight: bold;
      color: #4ECDC4;
      margin-top: 32rpx;
    }
  }
}
</style>