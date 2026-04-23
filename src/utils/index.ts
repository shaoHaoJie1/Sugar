/**
 * 工具函数集合
 */

// 播放音效
export function playSound(type: 'success' | 'error' | 'click' | 'complete') {
  const sounds: Record<string, string> = {
    success: '/static/audio/success.mp3',
    error: '/static/audio/error.mp3',
    click: '/static/audio/click.mp3',
    complete: '/static/audio/complete.mp3'
  }

  const innerAudioContext = uni.createInnerAudioContext()
  innerAudioContext.src = sounds[type] || sounds.click
  innerAudioContext.play()

  innerAudioContext.onEnded(() => {
    innerAudioContext.destroy()
  })
}

// 播放语音
export function playVoice(text: string) {
  // 使用系统语音朗读
  // #ifdef APP-PLUS
  plus.speech.startSpeak(text, {
    rate: 0.8,
    pitch: 1.0
  })
  // #endif
}

// 随机选择数组元素
export function randomSelect<T>(arr: T[], count: number): T[] {
  const result: T[] = []
  const copy = [...arr]

  for (let i = 0; i < count && copy.length > 0; i++) {
    const index = Math.floor(Math.random() * copy.length)
    result.push(copy[index])
    copy.splice(index, 1)
  }

  return result
}

// 随机数
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

// 打乱数组
export function shuffle<T>(arr: T[]): T[] {
  const result = [...arr]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = result[i]
    result[i] = result[j]
    result[j] = temp
  }
  return result
}

// 本地存储
export function saveData(key: string, data: any) {
  try {
    uni.setStorageSync(key, JSON.stringify(data))
  } catch (e) {
    console.error('保存数据失败', e)
  }
}

export function loadData<T>(key: string, defaultValue: T): T {
  try {
    const data = uni.getStorageSync(key)
    return data ? JSON.parse(data) : defaultValue
  } catch (e) {
    console.error('读取数据失败', e)
    return defaultValue
  }
}

// 格式化时间
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

// 延迟执行
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// 震动反馈
export function vibrate(type: 'short' | 'long' = 'short') {
  // #ifdef APP-PLUS
  plus.device.vibrate(type === 'short' ? 15 : 400)
  // #endif
}