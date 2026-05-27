<template>
  <view class="coloring-page">
    <!-- 工具栏 -->
    <view class="toolbar">
      <view class="tool-group">
        <view class="tool-btn" :class="{ active: tool === 'brush' }" @click="tool = 'brush'">
          <text>🖌</text>
        </view>
        <view class="tool-btn" :class="{ active: tool === 'eraser' }" @click="tool = 'eraser'">
          <text>🧹</text>
        </view>
      </view>

      <view class="tool-group">
        <view class="size-btn" @click="changeBrushSize(-2)">
          <text>-</text>
        </view>
        <text class="size-label">{{ brushSize }}</text>
        <view class="size-btn" @click="changeBrushSize(2)">
          <text>+</text>
        </view>
      </view>

      <view class="tool-group">
        <view class="tool-btn" @click="undo">
          <text>↩</text>
        </view>
        <view class="tool-btn" @click="clearCanvas">
          <text>🗑</text>
        </view>
        <view class="tool-btn" @click="saveCanvas">
          <text>💾</text>
        </view>
      </view>
    </view>

    <!-- 画布 -->
    <view class="canvas-wrapper">
      <canvas
        canvas-id="colorCanvas"
        id="colorCanvas"
        class="color-canvas"
        :style="{ width: canvasWidth + 'px', height: canvasHeight + 'px' }"
        @touchstart="onTouchStart"
        @touchmove="onTouchMove"
        @touchend="onTouchEnd"
        disable-scroll
      ></canvas>
    </view>

    <!-- 调色板 -->
    <view class="palette">
      <view
        class="color-dot"
        v-for="(color, index) in palette"
        :key="index"
        :style="{ backgroundColor: color, transform: selectedColorIndex === index ? 'scale(1.3)' : 'scale(1)' }"
        :class="{ selected: selectedColorIndex === index }"
        @click="selectColor(index)"
      >
        <view class="color-inner" v-if="selectedColorIndex === index"></view>
      </view>
    </view>

    <!-- 保存成功提示 -->
    <view class="save-toast" v-if="showSaveToast">
      <text>已保存到相册！</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { playSound } from '@/utils'

const palette = [
  '#FF6B6B', '#FFB347', '#FFE66D', '#A8E6CF',
  '#4ECDC4', '#85B7EB', '#7F77DD', '#DDA0DD',
  '#D4537E', '#8B4513', '#333333', '#FFFFFF'
]

const selectedColorIndex = ref(0)
const brushSize = ref(8)
const tool = ref<'brush' | 'eraser'>('brush')
const showSaveToast = ref(false)

const canvasWidth = ref(350)
const canvasHeight = ref(400)

let ctx: UniApp.CanvasContext | null = null
let isDrawing = false
let lastX = 0
let lastY = 0
let history: ImageData[] = []

function selectColor(index: number) {
  selectedColorIndex.value = index
  tool.value = 'brush'
  playSound('click')
}

function changeBrushSize(delta: number) {
  brushSize.value = Math.max(2, Math.min(30, brushSize.value + delta))
  playSound('click')
}

function initCanvas() {
  const sysInfo = uni.getSystemInfoSync()
  canvasWidth.value = Math.floor(sysInfo.windowWidth - 64)
  canvasHeight.value = Math.floor(sysInfo.windowHeight - 320)

  ctx = uni.createCanvasContext('colorCanvas')

  nextTick(() => {
    if (ctx) {
      ctx.setFillStyle('#FFFFFF')
      ctx.fillRect(0, 0, canvasWidth.value, canvasHeight.value)
      ctx.draw()
    }
  })
}

function getTouchPos(e: any) {
  const touch = e.touches[0] || e.changedTouches[0]
  return { x: touch.x, y: touch.y }
}

function onTouchStart(e: any) {
  isDrawing = true
  const pos = getTouchPos(e)
  lastX = pos.x
  lastY = pos.y

  // Save state for undo
  saveState()
}

function onTouchMove(e: any) {
  if (!isDrawing || !ctx) return
  e.preventDefault()

  const pos = getTouchPos(e)

  ctx.beginPath()
  ctx.setStrokeStyle(tool.value === 'eraser' ? '#FFFFFF' : palette[selectedColorIndex.value])
  ctx.setLineWidth(brushSize.value)
  ctx.setLineCap('round')
  ctx.setLineJoin('round')
  ctx.moveTo(lastX, lastY)
  ctx.lineTo(pos.x, pos.y)
  ctx.stroke()
  ctx.draw(true)

  lastX = pos.x
  lastY = pos.y
}

function onTouchEnd(_e: any) {
  isDrawing = false
}

function saveState() {
  // Uni-app canvas doesn't easily support getImageData
  // We use a simplified undo: store actions count
  if (history.length > 20) {
    history.shift()
  }
  // Placeholder for undo tracking
  history.push({} as ImageData)
}

function undo() {
  if (!ctx) return
  if (history.length > 0) {
    history.pop()
    // Redraw from start - simplified: just clear
    ctx.setFillStyle('#FFFFFF')
    ctx.fillRect(0, 0, canvasWidth.value, canvasHeight.value)
    ctx.draw()
    playSound('click')
  }
}

function clearCanvas() {
  if (!ctx) return
  ctx.setFillStyle('#FFFFFF')
  ctx.fillRect(0, 0, canvasWidth.value, canvasHeight.value)
  ctx.draw()
  history = []
  playSound('click')
}

function saveCanvas() {
  uni.canvasToTempFilePath({
    canvasId: 'colorCanvas',
    success: (res) => {
      uni.saveImageToPhotosAlbum({
        filePath: res.tempFilePath,
        success: () => {
          showSaveToast.value = true
          setTimeout(() => {
            showSaveToast.value = false
          }, 2000)
          playSound('success')
        },
        fail: () => {
          uni.showToast({ title: '保存失败，请授权相册权限', icon: 'none' })
        }
      })
    }
  })
}

onMounted(() => {
  initCanvas()
})
</script>

<style lang="scss" scoped>
.coloring-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #A8E6CF 0%, #F0FFF0 30%);
  padding: 16rpx 32rpx;
  display: flex;
  flex-direction: column;
  align-items: center;

  .toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    background: #FFFFFF;
    border-radius: 24rpx;
    padding: 16rpx 24rpx;
    margin-bottom: 16rpx;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);

    .tool-group {
      display: flex;
      align-items: center;
      gap: 12rpx;

      .tool-btn {
        width: 56rpx;
        height: 56rpx;
        background: #F5F5F5;
        border-radius: 16rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 28rpx;
        transition: all 0.2s ease;

        &:active {
          transform: scale(0.9);
        }

        &.active {
          background: #A8E6CF;
        }
      }

      .size-btn {
        width: 44rpx;
        height: 44rpx;
        background: #F5F5F5;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 28rpx;
        font-weight: bold;
        color: #333333;

        &:active {
          transform: scale(0.9);
        }
      }

      .size-label {
        font-size: 28rpx;
        font-weight: bold;
        color: #333333;
        min-width: 40rpx;
        text-align: center;
      }
    }
  }

  .canvas-wrapper {
    background: #FFFFFF;
    border-radius: 24rpx;
    box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
    overflow: hidden;
    margin-bottom: 16rpx;

    .color-canvas {
      background: #FFFFFF;
    }
  }

  .palette {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 16rpx;
    padding: 16rpx;
    background: #FFFFFF;
    border-radius: 24rpx;
    width: 100%;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);

    .color-dot {
      width: 64rpx;
      height: 64rpx;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s ease;
      box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.15);

      &:active {
        transform: scale(0.9) !important;
      }

      &.selected {
        box-shadow: 0 0 0 4rpx #FFFFFF, 0 0 0 8rpx #A8E6CF;
      }

      .color-inner {
        width: 24rpx;
        height: 24rpx;
        border-radius: 50%;
        background: #FFFFFF;
      }
    }
  }

  .save-toast {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(0, 0, 0, 0.7);
    color: #FFFFFF;
    padding: 24rpx 48rpx;
    border-radius: 24rpx;
    font-size: 32rpx;
    z-index: 100;
  }
}
</style>
