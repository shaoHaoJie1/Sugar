<script setup lang="ts">
import { onLaunch, onShow, onHide } from "@dcloudio/uni-app"

onLaunch(() => {
  console.log("Sugar App 启动")
})

onShow(() => {
  console.log("Sugar App 显示")
})

onHide(() => {
  console.log("Sugar App 隐藏")
})
</script>

<style>
/* 全局样式 */
page {
  background-color: #FFF9E6;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
}

/* 禁止选中 */
view, text {
  user-select: none;
}

/* 点击态 */
button, .btn {
  transition: transform 0.3s ease;
}

button:active, .btn:active {
  transform: scale(0.95);
}
</style>