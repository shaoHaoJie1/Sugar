# Sugar 项目记忆

## 项目概况
- **Sugar** — 学前儿童启蒙游戏 APP，基于 uni-app + Vue 3 + Pinia + TypeScript + SCSS
- 四大模块：识字认字(红)、数学启蒙(青)、益智游戏(绿)、音乐动画(紫)
- 构建工具：Vite 5.2.8，支持 H5/微信小程序/多端

## 技术约定
- 组件使用 Composition API (`<script setup lang="ts">`)
- 共享组件在 `src/components/common/`，通过 `index.ts` 统一导出
- 状态管理：Pinia store 在 `src/stores/`，目前只有 `useUserStore`
- 工具函数：`src/utils/index.ts`（playSound, playVoice, randomSelect, shuffle, saveData, vibrate 等）
- 路径别名：`@/` 映射 `./src/`
- 全局背景色：`#FFF9E6`，各模块有自己的主题渐变色
- 音频资源在 `src/static/audio/`，当前为 ffmpeg 生成的静音占位 MP3

## 已知问题
- `plus.speech.startSpeak` 类型定义不匹配（TS2339），原有代码问题
- 音频文件为静音占位，需替换为真实音频
- 音乐播放器使用模拟计时器，未接入真实音频播放

## 页面清单（15页）
- TabBar: home, reading/index, math/index, puzzle/index, music/index
- 子页: reading/learn, math/numbers, math/addition, math/compare, math/shape
- 子页: puzzle/jigsaw, puzzle/difference, puzzle/memory, puzzle/coloring
- 子页: music/player
