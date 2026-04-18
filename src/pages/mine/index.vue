<template>
  <view class="page">
    <view class="empty-state">
      <text class="empty-icon">📦</text>
      <text class="empty-title">我的纸箱</text>
      <text class="empty-desc">创作你的第一张卡片吧～</text>
    </view>

    <view class="stats">
      <view class="stat-item">
        <text class="stat-num">{{ cardCount }}</text>
        <text class="stat-label">已创作</text>
      </view>
      <view class="stat-item">
        <text class="stat-num">{{ unlockedCount }}</text>
        <text class="stat-label">已解锁动物</text>
      </view>
    </view>

    <view class="animal-collection">
      <text class="section-title">🐾 我的动物朋友</text>
      <view class="collection-grid">
        <view
          v-for="animal in allAnimals"
          :key="animal.id"
          class="collection-item"
          :class="{ locked: !isUnlocked(animal.id) }"
        >
          <text class="collection-emoji">{{ getEmoji(animal.species) }}</text>
          <text class="collection-name">{{ animal.name }}</text>
          <text v-if="!isUnlocked(animal.id)" class="unlock-hint">{{ animal.unlockCondition?.description }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { animals, type AnimalConfig } from '../../templates/animals'

const allAnimals = ref(animals)
const cardCount = ref(0)
const unlockedCount = ref(4)

function getEmoji(species: string): string {
  const map: Record<string, string> = {
    '小猫': '🐱', '小狗': '🐶', '信鸽': '🕊️', '乌龟': '🐢',
    '小象': '🐘', '小羊': '🐑', '北极熊': '🐻‍❄️', '水母': '🪼',
    '松鼠': '🐿️', '考拉': '🐨',
  }
  return map[species] || '🐾'
}

function isUnlocked(id: string): boolean {
  return ['tsuki', 'ralph', 'louis', 'shifu'].includes(id)
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: linear-gradient(180deg, #FFF9F5 0%, #FFFFFF 100%);
  padding: 40rpx;
  padding-bottom: 120rpx;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60rpx 0;
}

.empty-icon {
  font-size: 80rpx;
}

.empty-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #3D2B1F;
  margin-top: 20rpx;
}

.empty-desc {
  font-size: 26rpx;
  color: #A09080;
  margin-top: 8rpx;
}

.stats {
  display: flex;
  justify-content: center;
  gap: 80rpx;
  padding: 40rpx 0;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-num {
  font-size: 48rpx;
  font-weight: 700;
  color: #C9A88A;
}

.stat-label {
  font-size: 24rpx;
  color: #A09080;
  margin-top: 8rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #5C4A3A;
  display: block;
  margin-bottom: 24rpx;
}

.collection-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
}

.collection-item {
  width: calc(33.33% - 14rpx);
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx 12rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.03);
}

.collection-item.locked {
  opacity: 0.5;
}

.collection-emoji {
  font-size: 48rpx;
}

.collection-name {
  font-size: 24rpx;
  font-weight: 500;
  color: #3D2B1F;
  margin-top: 8rpx;
}

.unlock-hint {
  font-size: 18rpx;
  color: #C0A080;
  margin-top: 4rpx;
  text-align: center;
}
</style>
