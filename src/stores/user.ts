import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// 用户信息
interface UserInfo {
  name: string
  age: number
  avatar: string
}

// 学习进度
interface Progress {
  reading: number    // 识字进度 (0-100)
  math: number       // 数学进度 (0-100)
  puzzle: number     // 益智进度 (0-100)
  music: number      // 音乐进度 (0-100)
}

// 成就
interface Achievement {
  id: string
  name: string
  icon: string
  unlocked: boolean
  unlockedAt?: string
}

export const useUserStore = defineStore('user', () => {
  // 用户信息
  const userInfo = ref<UserInfo>({
    name: '小萌豆',
    age: 4,
    avatar: ''
  })

  // 学习进度
  const progress = ref<Progress>({
    reading: 0,
    math: 0,
    puzzle: 0,
    music: 0
  })

  // 成就列表
  const achievements = ref<Achievement[]>([])

  // 学习天数
  const studyDays = ref(0)

  // 今日是否已学习
  const hasStudiedToday = ref(false)

  // 总进度
  const totalProgress = computed(() => {
    const { reading, math, puzzle, music } = progress.value
    return Math.round((reading + math + puzzle + music) / 4)
  })

  // 更新用户信息
  function updateUserInfo(info: Partial<UserInfo>) {
    userInfo.value = { ...userInfo.value, ...info }
  }

  // 更新进度
  function updateProgress(module: keyof Progress, value: number) {
    progress.value[module] = Math.min(100, Math.max(0, value))
    checkAchievements()
  }

  // 增加进度
  function addProgress(module: keyof Progress, value: number) {
    progress.value[module] = Math.min(100, progress.value[module] + value)
    checkAchievements()
  }

  // 检查成就
  function checkAchievements() {
    // 学习进度成就
    if (progress.value.reading >= 10) {
      unlockAchievement('reading_10')
    }
    if (progress.value.math >= 10) {
      unlockAchievement('math_10')
    }
    if (totalProgress.value >= 50) {
      unlockAchievement('progress_50')
    }
  }

  // 解锁成就
  function unlockAchievement(id: string) {
    const achievement = achievements.value.find(a => a.id === id)
    if (achievement && !achievement.unlocked) {
      achievement.unlocked = true
      achievement.unlockedAt = new Date().toISOString()
    }
  }

  // 完成今日学习
  function completeTodayStudy() {
    if (!hasStudiedToday.value) {
      studyDays.value++
      hasStudiedToday.value = true
      if (studyDays.value >= 7) {
        unlockAchievement('study_7_days')
      }
    }
  }

  return {
    userInfo,
    progress,
    achievements,
    studyDays,
    hasStudiedToday,
    totalProgress,
    updateUserInfo,
    updateProgress,
    addProgress,
    unlockAchievement,
    completeTodayStudy
  }
})