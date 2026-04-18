/**
 * 本地存储工具 - 用于小程序端数据持久化
 * MVP 阶段不依赖云开发，全部使用本地缓存
 */

const STORAGE_KEYS = {
  CARDS: 'pet_layout_cards',
  UNLOCKED: 'pet_layout_unlocked',
  SETTINGS: 'pet_layout_settings',
  USER_INFO: 'pet_layout_user_info',
}

export interface CardRecord {
  id: string
  animalId: string
  content: string
  bgIndex: number
  imagePath?: string
  createdAt: number
}

// === 卡片管理 ===

export function getCards(): CardRecord[] {
  try {
    const data = uni.getStorageSync(STORAGE_KEYS.CARDS)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function saveCard(card: CardRecord): void {
  const cards = getCards()
  cards.unshift(card)
  // 最多保留100条
  if (cards.length > 100) cards.length = 100
  uni.setStorageSync(STORAGE_KEYS.CARDS, JSON.stringify(cards))
}

export function deleteCard(id: string): void {
  const cards = getCards().filter((c) => c.id !== id)
  uni.setStorageSync(STORAGE_KEYS.CARDS, JSON.stringify(cards))
}

export function getCardCount(): number {
  return getCards().length
}

// === 动物解锁 ===

export function getUnlockedAnimals(): string[] {
  try {
    const data = uni.getStorageSync(STORAGE_KEYS.UNLOCKED)
    return data ? JSON.parse(data) : ['tsuki', 'ralph', 'louis', 'shifu']
  } catch {
    return ['tsuki', 'ralph', 'louis', 'shifu']
  }
}

export function unlockAnimal(animalId: string): void {
  const unlocked = getUnlockedAnimals()
  if (!unlocked.includes(animalId)) {
    unlocked.push(animalId)
    uni.setStorageSync(STORAGE_KEYS.UNLOCKED, JSON.stringify(unlocked))
  }
}

export function isAnimalUnlocked(animalId: string): boolean {
  return getUnlockedAnimals().includes(animalId)
}

export function getUnlockedCount(): number {
  return getUnlockedAnimals().length
}

// === 解锁条件检查 ===

export function checkUnlockConditions(): string[] {
  const newlyUnlocked: string[] = []
  const { animals } = require('../templates/animals')

  for (const animal of animals) {
    if (isAnimalUnlocked(animal.id)) continue
    const cond = animal.unlockCondition
    if (!cond) continue

    let shouldUnlock = false
    switch (cond.type) {
      case 'cards':
        shouldUnlock = getCardCount() >= cond.value
        break
      case 'days': {
        const settings = getSettings()
        if (settings.firstUseDate) {
          const days = Math.floor((Date.now() - settings.firstUseDate) / 86400000)
          shouldUnlock = days >= cond.value
        }
        break
      }
      // share_friend, share_moments, invite 需要后端支持，暂不实现
    }

    if (shouldUnlock) {
      unlockAnimal(animal.id)
      newlyUnlocked.push(animal.id)
    }
  }

  return newlyUnlocked
}

// === 设置 ===

interface Settings {
  firstUseDate?: number
  shareCount?: number
  inviteCount?: number
}

function getSettings(): Settings {
  try {
    const data = uni.getStorageSync(STORAGE_KEYS.SETTINGS)
    return data ? JSON.parse(data) : {}
  } catch {
    return {}
  }
}

export function initFirstUse(): void {
  const settings = getSettings()
  if (!settings.firstUseDate) {
    settings.firstUseDate = Date.now()
    uni.setStorageSync(STORAGE_KEYS.SETTINGS, JSON.stringify(settings))
  }
}

export function incrementShareCount(): void {
  const settings = getSettings()
  settings.shareCount = (settings.shareCount || 0) + 1
  uni.setStorageSync(STORAGE_KEYS.SETTINGS, JSON.stringify(settings))
}
