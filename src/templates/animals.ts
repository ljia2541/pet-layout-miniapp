export interface AnimalConfig {
  id: string
  name: string
  species: string
  tagline: string
  personality: string
  style: {
    primaryColor: string
    secondaryColor: string
    bgColor: string
    fontColor: string
    accentColor: string
    fontFamily: string
    decoration: string
  }
  layout: {
    padding: number
    lineHeight: number
    textAlign: 'left' | 'center' | 'right'
    titleSize: number
    bodySize: number
    borderRadius: number
  }
  backgrounds: string[]
  unlockCondition?: {
    type: 'default' | 'share_friend' | 'cards' | 'days' | 'share_moments' | 'invite'
    value: number
    description: string
  }
}

export const animals: AnimalConfig[] = [
  {
    id: 'tsuki',
    name: '月见',
    species: '小猫',
    tagline: '独居京都的日系小猫',
    personality: '爱独处，不喜欢吵闹，空闲时喜欢坐在鸭川边看着流水梳理思绪',
    style: {
      primaryColor: '#E8D5C4',
      secondaryColor: '#F5EDE3',
      bgColor: '#FFF9F5',
      fontColor: '#5C4A3A',
      accentColor: '#C9A88A',
      fontFamily: 'serif',
      decoration: 'cat_silhouette',
    },
    layout: {
      padding: 48,
      lineHeight: 2.0,
      textAlign: 'left',
      titleSize: 20,
      bodySize: 15,
      borderRadius: 16,
    },
    backgrounds: ['#FFF9F5', '#F5F0EB', '#FBF5EF'],
    unlockCondition: { type: 'default', value: 0, description: '默认可用' },
  },
  {
    id: 'ralph',
    name: '拉尔夫',
    species: '小狗',
    tagline: '建筑系在读的极简小狗',
    personality: '理性冷静，崇尚简洁，最介意电视机没和墙面对齐',
    style: {
      primaryColor: '#2C2C2C',
      secondaryColor: '#F5F5F5',
      bgColor: '#FAFAFA',
      fontColor: '#333333',
      accentColor: '#E8503A',
      fontFamily: 'sans-serif',
      decoration: 'geometric_lines',
    },
    layout: {
      padding: 40,
      lineHeight: 1.8,
      textAlign: 'center',
      titleSize: 22,
      bodySize: 14,
      borderRadius: 4,
    },
    backgrounds: ['#FAFAFA', '#F0F0F0', '#FFFFFF'],
    unlockCondition: { type: 'default', value: 0, description: '默认可用' },
  },
  {
    id: 'louis',
    name: '路易',
    species: '信鸽',
    tagline: '环球旅行的明信片收藏家',
    personality: '总是在路上的小信鸽，热衷分享新鲜见闻',
    style: {
      primaryColor: '#C4A35A',
      secondaryColor: '#F5E6C8',
      bgColor: '#FDF8EE',
      fontColor: '#5C4B2E',
      accentColor: '#8B7355',
      fontFamily: 'serif',
      decoration: 'stamp_postcard',
    },
    layout: {
      padding: 44,
      lineHeight: 1.9,
      textAlign: 'left',
      titleSize: 18,
      bodySize: 14,
      borderRadius: 8,
    },
    backgrounds: ['#FDF8EE', '#F5EFE0', '#FFF5E0'],
    unlockCondition: { type: 'default', value: 0, description: '默认可用' },
  },
  {
    id: 'shifu',
    name: '师傅',
    species: '乌龟',
    tagline: '编辑部里的老学究',
    personality: '干了一辈子的老乌龟，喜欢一切够老的东西',
    style: {
      primaryColor: '#6B4226',
      secondaryColor: '#E8D5B7',
      bgColor: '#F5EDE0',
      fontColor: '#3D2B1F',
      accentColor: '#8B0000',
      fontFamily: 'serif',
      decoration: 'seal_classic',
    },
    layout: {
      padding: 48,
      lineHeight: 2.2,
      textAlign: 'center',
      titleSize: 20,
      bodySize: 16,
      borderRadius: 0,
    },
    backgrounds: ['#F5EDE0', '#EDE4D3', '#F0E8D8'],
    unlockCondition: { type: 'default', value: 0, description: '默认可用' },
  },
  {
    id: 'liangliang',
    name: '亮亮',
    species: '小象',
    tagline: '活在千禧年的小象',
    personality: '房间像时光机摆满小时候的回忆，愿意一辈子活在童年',
    style: {
      primaryColor: '#FF9FB0',
      secondaryColor: '#FFE5EC',
      bgColor: '#FFF5F8',
      fontColor: '#5C3A4A',
      accentColor: '#7EC8E3',
      fontFamily: 'sans-serif',
      decoration: 'rainbow_sticker',
    },
    layout: {
      padding: 36,
      lineHeight: 1.8,
      textAlign: 'center',
      titleSize: 20,
      bodySize: 15,
      borderRadius: 24,
    },
    backgrounds: ['#FFF5F8', '#F0F5FF', '#FFF8F0'],
    unlockCondition: { type: 'share_friend', value: 1, description: '分享给1位好友解锁' },
  },
  {
    id: 'miles',
    name: '迈尔斯',
    species: '小羊',
    tagline: '爱长跑的杂志社主编',
    personality: '热爱长跑，喜欢所有长期的事物，比起速度更在乎坚持',
    style: {
      primaryColor: '#C41E3A',
      secondaryColor: '#F5F5F5',
      bgColor: '#FFFFFF',
      fontColor: '#1A1A1A',
      accentColor: '#C41E3A',
      fontFamily: 'serif',
      decoration: 'magazine_column',
    },
    layout: {
      padding: 40,
      lineHeight: 1.7,
      textAlign: 'left',
      titleSize: 24,
      bodySize: 14,
      borderRadius: 2,
    },
    backgrounds: ['#FFFFFF', '#F8F8F8', '#FAFAFA'],
    unlockCondition: { type: 'cards', value: 5, description: '创作5张卡片解锁' },
  },
  {
    id: 'director',
    name: '北极熊主任',
    species: '北极熊',
    tagline: '重大时刻才出现的教导主任',
    personality: '说话简短，走路双手背在身后，只在重要时刻出现',
    style: {
      primaryColor: '#C5A55A',
      secondaryColor: '#FFFEF5',
      bgColor: '#FFFDF5',
      fontColor: '#2C2C2C',
      accentColor: '#C5A55A',
      fontFamily: 'serif',
      decoration: 'certificate_gold',
    },
    layout: {
      padding: 44,
      lineHeight: 2.0,
      textAlign: 'center',
      titleSize: 22,
      bodySize: 16,
      borderRadius: 0,
    },
    backgrounds: ['#FFFDF5', '#FFF9E8', '#FFFFF0'],
    unlockCondition: { type: 'days', value: 7, description: '使用7天自动解锁' },
  },
  {
    id: 'paopao',
    name: '泡泡',
    species: '水母',
    tagline: '飘忽梦幻的透明水母',
    personality: '飘忽不定、透明感满满、爱幻想的深海居民',
    style: {
      primaryColor: '#B8A9E8',
      secondaryColor: '#EDE8F5',
      bgColor: '#F8F5FF',
      fontColor: '#4A3F6B',
      accentColor: '#A8D8EA',
      fontFamily: 'sans-serif',
      decoration: 'bubble_gradient',
    },
    layout: {
      padding: 44,
      lineHeight: 2.0,
      textAlign: 'center',
      titleSize: 18,
      bodySize: 15,
      borderRadius: 32,
    },
    backgrounds: ['#F8F5FF', '#F0EBFF', '#F5F0FF'],
    unlockCondition: { type: 'share_moments', value: 1, description: '分享到朋友圈解锁' },
  },
  {
    id: 'lizi',
    name: '栗子',
    species: '松鼠',
    tagline: '活泼话多的手绘松鼠',
    personality: '爱囤积小东西、话多、精力旺盛、涂鸦小能手',
    style: {
      primaryColor: '#A0724A',
      secondaryColor: '#F5E6D3',
      bgColor: '#FFF8F0',
      fontColor: '#4A3520',
      accentColor: '#E8A862',
      fontFamily: 'sans-serif',
      decoration: 'doodle_crayon',
    },
    layout: {
      padding: 36,
      lineHeight: 1.8,
      textAlign: 'left',
      titleSize: 18,
      bodySize: 15,
      borderRadius: 20,
    },
    backgrounds: ['#FFF8F0', '#FFF5E8', '#FFFBF0'],
    unlockCondition: { type: 'cards', value: 10, description: '创作10张卡片解锁' },
  },
  {
    id: 'abu',
    name: '阿布',
    species: '考拉',
    tagline: '爱睡觉的自然清新考拉',
    personality: '慢生活代表、爱睡觉、植物控、享受当下',
    style: {
      primaryColor: '#7BA37E',
      secondaryColor: '#E5F0E6',
      bgColor: '#F2F8F2',
      fontColor: '#3A5C3C',
      accentColor: '#A8C8A0',
      fontFamily: 'sans-serif',
      decoration: 'leaf_wreath',
    },
    layout: {
      padding: 44,
      lineHeight: 2.0,
      textAlign: 'center',
      titleSize: 18,
      bodySize: 15,
      borderRadius: 16,
    },
    backgrounds: ['#F2F8F2', '#EAF2EA', '#F0F8F0'],
    unlockCondition: { type: 'invite', value: 2, description: '邀请2位新用户解锁' },
  },
]

export function getAnimal(id: string): AnimalConfig | undefined {
  return animals.find((a) => a.id === id)
}

export function getDefaultAnimals(): AnimalConfig[] {
  return animals.filter((a) => a.unlockCondition?.type === 'default')
}
