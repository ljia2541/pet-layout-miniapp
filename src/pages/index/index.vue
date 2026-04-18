<template>
  <view class="page">
    <!-- 顶部问候 -->
    <view class="header">
      <text class="greeting">{{ greeting }}</text>
      <text class="subtitle">今天想让谁帮你排版呢？</text>
    </view>

    <!-- 今日推荐 -->
    <view class="today-section" v-if="todayAnimal">
      <view class="section-title">
        <text class="title-text">✨ 今日推荐</text>
      </view>
      <view class="today-card" @tap="selectAnimal(todayAnimal)">
        <view class="today-avatar" :style="{ background: todayAnimal.style.primaryColor }">
          <text class="avatar-emoji">{{ getEmoji(todayAnimal.species) }}</text>
        </view>
        <view class="today-info">
          <text class="today-name">{{ todayAnimal.name }}</text>
          <text class="today-species">{{ todayAnimal.species }} · {{ todayAnimal.tagline }}</text>
          <text class="today-personality">{{ todayAnimal.personality }}</text>
        </view>
        <text class="today-go">→</text>
      </view>
    </view>

    <!-- 全部动物 -->
    <view class="animals-section">
      <view class="section-title">
        <text class="title-text">🐾 排版事务所</text>
      </view>
      <view class="animals-grid">
        <view
          v-for="animal in animals"
          :key="animal.id"
          class="animal-card"
          :class="{ locked: !isUnlocked(animal.id) }"
          @tap="selectAnimal(animal)"
        >
          <view class="animal-avatar" :style="{ background: animal.style.bgColor }">
            <text class="avatar-emoji">{{ getEmoji(animal.species) }}</text>
          </view>
          <text class="animal-name">{{ animal.name }}</text>
          <text class="animal-species">{{ animal.species }}</text>
          <view v-if="!isUnlocked(animal.id)" class="lock-badge">
            <text class="lock-text">🔒</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { animals, getAnimal, getDefaultAnimals, type AnimalConfig } from '../../templates/animals'

const greeting = computed(() => {
  const h = new Date().getHours()
  if (h < 6) return '夜深了 🌙'
  if (h < 9) return '早上好 ☀️'
  if (h < 12) return '上午好 🌿'
  if (h < 14) return '中午好 🍃'
  if (h < 18) return '下午好 🌸'
  if (h < 22) return '晚上好 🌙'
  return '夜深了 🌙'
})

// 今日推荐：按星期几轮换
const todayAnimal = computed(() => {
  const day = new Date().getDay()
  const defaultAnimals = getDefaultAnimals()
  return defaultAnimals[day % defaultAnimals.length]
})

function getEmoji(species: string): string {
  const map: Record<string, string> = {
    '小猫': '🐱',
    '小狗': '🐶',
    '信鸽': '🕊️',
    '乌龟': '🐢',
    '小象': '🐘',
    '小羊': '🐑',
    '北极熊': '🐻‍❄️',
    '水母': '🪼',
    '松鼠': '🐿️',
    '考拉': '🐨',
  }
  return map[species] || '🐾'
}

function isUnlocked(animalId: string): boolean {
  // TODO: 从本地缓存读取解锁状态
  const defaults = ['tsuki', 'ralph', 'louis', 'shifu']
  return defaults.includes(animalId)
}

function selectAnimal(animal: AnimalConfig) {
  if (!isUnlocked(animal.id)) {
    uni.showToast({ title: '还没有解锁哦～', icon: 'none' })
    return
  }
  uni.navigateTo({
    url: `/pages/create/index?animalId=${animal.id}`,
  })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: linear-gradient(180deg, #FFF9F5 0%, #FFFFFF 100%);
  padding-bottom: 120rpx;
}

.header {
  padding: 60rpx 40rpx 30rpx;
}

.greeting {
  font-size: 44rpx;
  font-weight: 700;
  color: #3D2B1F;
  display: block;
}

.subtitle {
  font-size: 28rpx;
  color: #A09080;
  margin-top: 12rpx;
  display: block;
}

.section-title {
  padding: 30rpx 40rpx 20rpx;
}

.title-text {
  font-size: 32rpx;
  font-weight: 600;
  color: #5C4A3A;
}

/* 今日推荐 */
.today-card {
  margin: 0 40rpx;
  background: #FFFFFF;
  border-radius: 24rpx;
  padding: 32rpx;
  display: flex;
  align-items: center;
  box-shadow: 0 4rpx 24rpx rgba(0, 0, 0, 0.04);
}

.today-avatar {
  width: 96rpx;
  height: 96rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.avatar-emoji {
  font-size: 44rpx;
}

.today-info {
  flex: 1;
  margin-left: 24rpx;
}

.today-name {
  font-size: 32rpx;
  font-weight: 600;
  color: #3D2B1F;
  display: block;
}

.today-species {
  font-size: 24rpx;
  color: #A09080;
  margin-top: 4rpx;
  display: block;
}

.today-personality {
  font-size: 22rpx;
  color: #C0B0A0;
  margin-top: 8rpx;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 400rpx;
}

.today-go {
  font-size: 36rpx;
  color: #D0C0B0;
  margin-left: 16rpx;
}

/* 动物网格 */
.animals-grid {
  display: flex;
  flex-wrap: wrap;
  padding: 0 28rpx;
}

.animal-card {
  width: calc(50% - 24rpx);
  margin: 12rpx;
  background: #FFFFFF;
  border-radius: 24rpx;
  padding: 32rpx 24rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 2rpx 16rpx rgba(0, 0, 0, 0.03);
  position: relative;
}

.animal-card.locked {
  opacity: 0.6;
}

.animal-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16rpx;
}

.animal-name {
  font-size: 28rpx;
  font-weight: 600;
  color: #3D2B1F;
}

.animal-species {
  font-size: 22rpx;
  color: #A09080;
  margin-top: 4rpx;
}

.lock-badge {
  position: absolute;
  top: 16rpx;
  right: 16rpx;
}

.lock-text {
  font-size: 28rpx;
}
</style>
