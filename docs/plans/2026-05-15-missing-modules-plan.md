# Sugar 未实现模块 — 实施计划

## Task 1: 大小比较模块 (math/compare.vue)
- 创建 math/compare.vue 页面
- 实现拖拽排序交互（touch 事件）
- 数据：3-5个数字 + 水果图标
- 吸附/弹回逻辑 + 音效反馈
- 完成庆祝 + store 进度更新
- 在 pages.json 注册路由
- 修改 math/index.vue 中 goCompare 跳转

## Task 2: 图形认知模块 (math/shape.vue)
- 创建 math/shape.vue 页面
- 绘制 SVG 图形（圆形、三角形、正方形、长方形、星形）
- 拖拽图形到对应轮廓
- 匹配成功/失败反馈
- 完成庆祝 + store 进度更新
- 在 pages.json 注册路由
- 修改 math/index.vue 中 goShape 跳转

## Task 3: 记忆配对模块 (puzzle/memory.vue)
- 创建 puzzle/memory.vue 页面
- 4x4 网格翻牌游戏
- 翻牌 CSS 3D 动画
- 配对逻辑 + 步数/计时统计
- 星级评价
- 在 pages.json 注册路由
- 修改 puzzle/index.vue 中 goMemory 跳转

## Task 4: 涂色画板模块 (puzzle/coloring.vue)
- 创建 puzzle/coloring.vue 页面
- Canvas 画板 + 触摸绘画
- 底部调色板（12色）
- 画笔大小调节
- 清除/撤销功能
- 在 pages.json 注册路由
- 修改 puzzle/index.vue 中 goColoring 跳转

## Task 5: 生成静音占位 MP3 文件
- 用 Python + struct 模块生成 MP3 文件
- 音效文件（1-2秒）
- 儿歌/故事/古诗占位文件

## Task 6: 更新 pages.json + 模块入口修复
- 注册所有新页面路由
- 修改 math/index.vue 移除"即将上线"提示，改为实际跳转
- 修改 puzzle/index.vue 移除"即将上线"提示，改为实际跳转
