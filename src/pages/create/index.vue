<template>
  <view class="page" :style="{ background: animal?.style.bgColor || '#FFF9F5' }">
    <!-- 动物选择器 -->
    <scroll-view scroll-x class="animal-bar">
      <view
        v-for="a in unlockedAnimals"
        :key="a.id"
        class="bar-item"
        :class="{ active: a.id === currentAnimalId }"
        @tap="switchAnimal(a.id)"
      >
        <view class="bar-avatar" :style="{ background: a.style.bgColor }">
          <text class="bar-emoji">{{ getEmoji(a.species) }}</text>
        </view>
        <text class="bar-name">{{ a.name }}</text>
      </view>
    </scroll-view>

    <!-- 卡片预览 -->
    <view class="preview-area">
      <view
        class="card-preview"
        :style="{
          background: currentBg,
          borderRadius: (animal?.layout.borderRadius || 16) + 'px',
          padding: (animal?.layout.padding || 40) + 'px',
        }"
      >
        <text
          class="card-text"
          :style="{
            color: animal?.style.fontColor,
            fontSize: (animal?.layout.bodySize || 15) + 'px',
            lineHeight: animal?.layout.lineHeight || 1.8,
            textAlign: animal?.layout.textAlign || 'left',
            fontFamily: animal?.style.fontFamily || 'sans-serif',
          }"
        >{{ content || '在这里写下你的心情...' }}</text>
      </view>
    </view>

    <!-- 背景选择 -->
    <view class="bg-selector">
      <view
        v-for="(bg, idx) in animal?.backgrounds || []"
        :key="idx"
        class="bg-dot"
        :class="{ active: bgIndex === idx }"
        :style="{ background: bg }"
        @tap="bgIndex = idx"
      />
    </view>

    <!-- 文字输入 -->
    <view class="input-area">
      <textarea
        v-model="content"
        class="text-input"
        placeholder="写下你想说的话..."
        :maxlength="200"
        :auto-height="false"
      />
      <text class="char-count">{{ content.length }}/200</text>
    </view>

    <!-- 底部操作 -->
    <view class="actions">
      <view class="btn-save" @tap="saveCard">
        <text class="btn-text">保存到相册</text>
      </view>
      <view class="btn-share" @tap="shareCard">
        <text class="btn-text">分享给朋友</text>
      </view>
    </view>

    <!-- 隐藏的 Canvas -->
    <canvas
      type="2d"
      id="cardCanvas"
      class="card-canvas"
      :style="{ width: '1080px', height: '1440px' }"
    />
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { animals, getAnimal, getDefaultAnimals, type AnimalConfig } from '../../templates/animals'
import { renderCard } from '../../utils/renderer'

const currentAnimalId = ref('tsuki')
const content = ref('')
const bgIndex = ref(0)

const animal = computed(() => getAnimal(currentAnimalId.value))
const currentBg = computed(() => animal.value?.backgrounds[bgIndex.value] || '#FFF9F5')

const unlockedAnimals = computed(() => {
  const defaults = ['tsuki', 'ralph', 'louis', 'shifu']
  return animals.filter((a) => defaults.includes(a.id))
})

onMounted(() => {
  const pages = getCurrentPages()
  const page = pages[pages.length - 1] as any
  if (page?.options?.animalId) {
    currentAnimalId.value = page.options.animalId
  }
})

function getEmoji(species: string): string {
  const map: Record<string, string> = {
    '小猫': '🐱', '小狗': '🐶', '信鸽': '🕊️', '乌龟': '🐢',
    '小象': '🐘', '小羊': '🐑', '北极熊': '🐻‍❄️', '水母': '🪼',
    '松鼠': '🐿️', '考拉': '🐨',
  }
  return map[species] || '🐾'
}

function switchAnimal(id: string) {
  currentAnimalId.value = id
  bgIndex.value = 0
}

function saveCard() {
  renderCanvas(() => {
    uni.canvasToTempFilePath({
      canvasId: 'cardCanvas',
      success: (res) => {
        uni.saveImageToPhotosAlbum({
          filePath: res.tempFilePath,
          success: () => uni.showToast({ title: '已保存到相册' }),
          fail: () => uni.showToast({ title: '保存失败', icon: 'none' }),
        })
      },
    })
  })
}

function shareCard() {
  // 小程序分享走 onShareAppMessage
  uni.showToast({ title: '请点击右上角分享', icon: 'none' })
}

function renderCanvas(callback?: () => void) {
  const query = uni.createSelectorQuery()
  query.select('#cardCanvas').fields({ node: true, size: true }).exec((res) => {
    if (!res[0]) return
    const canvas = res[0].node
    
    renderCard({
      canvas,
      animal: animal.value!,
      text: content.value,
      bgIndex: bgIndex.value,
      width: 1080,
      height: 1440,
    })
    
    callback?.()
  })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 动物选择器 */
.animal-bar {
  white-space: nowrap;
  padding: 20rpx 24rpx;
  background: #FFFFFF;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.03);
}

.bar-item {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  margin: 0 16rpx;
  opacity: 0.5;
}

.bar-item.active {
  opacity: 1;
}

.bar-avatar {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 4rpx solid transparent;
}

.bar-item.active .bar-avatar {
  border-color: #C9A88A;
}

.bar-emoji {
  font-size: 36rpx;
}

.bar-name {
  font-size: 20rpx;
  color: #888;
  margin-top: 6rpx;
}

/* 卡片预览 */
.preview-area {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40rpx;
}

.card-preview {
  width: 100%;
  min-height: 500rpx;
  box-shadow: 0 8rpx 40rpx rgba(0, 0, 0, 0.06);
}

.card-text {
  white-space: pre-wrap;
  word-break: break-all;
}

/* 背景选择 */
.bg-selector {
  display: flex;
  justify-content: center;
  padding: 20rpx;
  gap: 20rpx;
}

.bg-dot {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  border: 4rpx solid transparent;
}

.bg-dot.active {
  border-color: #C9A88A;
}

/* 文字输入 */
.input-area {
  padding: 20rpx 40rpx;
  position: relative;
}

.text-input {
  width: 100%;
  height: 200rpx;
  background: #FFFFFF;
  border-radius: 16rpx;
  padding: 24rpx;
  font-size: 28rpx;
  color: #3D2B1F;
  box-sizing: border-box;
}

.char-count {
  position: absolute;
  right: 56rpx;
  bottom: 36rpx;
  font-size: 22rpx;
  color: #C0B0A0;
}

/* 操作按钮 */
.actions {
  display: flex;
  padding: 20rpx 40rpx 60rpx;
  gap: 20rpx;
}

.btn-save {
  flex: 1;
  height: 88rpx;
  background: #C9A88A;
  border-radius: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-share {
  flex: 1;
  height: 88rpx;
  background: #FFFFFF;
  border: 2rpx solid #C9A88A;
  border-radius: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-text {
  font-size: 28rpx;
  color: #FFFFFF;
}

.btn-share .btn-text {
  color: #C9A88A;
}

/* Canvas */
.card-canvas {
  position: fixed;
  left: -9999px;
  top: -9999px;
}
</style>
