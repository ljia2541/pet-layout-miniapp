/**
 * Card Renderer - Canvas 2D 渲染引擎
 * 每个动物独特的卡片渲染逻辑
 */

import type { AnimalConfig } from '../templates/animals'

export interface RenderOptions {
  canvas: any
  animal: AnimalConfig
  text: string
  bgIndex: number
  width?: number
  height?: number
}

export function renderCard(options: RenderOptions) {
  const { canvas, animal, text, bgIndex } = options
  const w = options.width || 1080
  const h = options.height || 1440

  const ctx = canvas.getContext('2d')
  const dpr = 2 // 固定2倍渲染
  canvas.width = w * dpr
  canvas.height = h * dpr
  ctx.scale(dpr, dpr)

  // 1. 背景
  drawBackground(ctx, animal, bgIndex, w, h)

  // 2. 装饰元素
  drawDecoration(ctx, animal, w, h)

  // 3. 文字内容
  drawText(ctx, animal, text, w, h)

  // 4. 底部署名
  drawSignature(ctx, animal, w, h)
}

function drawBackground(ctx: any, animal: AnimalConfig, bgIndex: number, w: number, h: number) {
  const bgColor = animal.backgrounds[bgIndex] || animal.style.bgColor
  ctx.fillStyle = bgColor

  const r = animal.layout.borderRadius
  if (r > 0) {
    roundRect(ctx, 0, 0, w, h, r)
    ctx.fill()
  } else {
    ctx.fillRect(0, 0, w, h)
  }

  // 微妙的纹理叠加
  ctx.fillStyle = animal.style.accentColor + '08'
  for (let i = 0; i < 8; i++) {
    ctx.beginPath()
    ctx.arc(
      Math.random() * w,
      Math.random() * h,
      60 + Math.random() * 120,
      0,
      Math.PI * 2
    )
    ctx.fill()
  }
}

function drawDecoration(ctx: any, animal: AnimalConfig, w: number, h: number) {
  const accent = animal.style.accentColor
  const primary = animal.style.primaryColor

  switch (animal.id) {
    case 'tsuki': // 月见 - 猫咪剪影 + 月亮
      drawCatSilhouette(ctx, accent, w, h)
      break
    case 'ralph': // 拉尔夫 - 几何线条
      drawGeometricLines(ctx, accent, w, h)
      break
    case 'louis': // 路易 - 邮票边框 + 明信片
      drawStampBorder(ctx, accent, w, h)
      break
    case 'shifu': // 师傅 - 古典边框 + 印泥
      drawClassicBorder(ctx, accent, primary, w, h)
      break
    case 'liangliang': // 亮亮 - 彩虹 + 星星
      drawRainbowStars(ctx, w, h)
      break
    case 'miles': // 迈尔斯 - 杂志分栏线
      drawMagazineLayout(ctx, accent, w, h)
      break
    case 'director': // 北极熊主任 - 金色证书边框
      drawCertificateBorder(ctx, accent, w, h)
      break
    case 'paopao': // 泡泡 - 气泡 + 渐变
      drawBubbles(ctx, accent, w, h)
      break
    case 'lizi': // 栗子 - 涂鸦边框
      drawDoodleBorder(ctx, accent, w, h)
      break
    case 'abu': // 阿布 - 花环 + 叶子
      drawLeafWreath(ctx, accent, w, h)
      break
  }
}

function drawText(ctx: any, animal: AnimalConfig, text: string, w: number, h: number) {
  const pad = animal.layout.padding * 2
  const fontSize = animal.layout.bodySize * 2
  const lineHeight = fontSize * animal.layout.lineHeight

  ctx.fillStyle = animal.style.fontColor
  ctx.font = `${fontSize}px ${animal.style.fontFamily === 'serif' ? 'serif' : 'sans-serif'}`

  const align = animal.layout.textAlign
  ctx.textAlign = align

  const maxWidth = w - pad * 2
  const x = align === 'center' ? w / 2 : pad

  // 顶部留出装饰空间
  const startY = pad + 120

  wrapText(ctx, text || '在这里写下你的心情...', x, startY, maxWidth, lineHeight)
}

function drawSignature(ctx: any, animal: AnimalConfig, w: number, h: number) {
  ctx.fillStyle = animal.style.accentColor + '80'
  ctx.font = '20px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(`— ${animal.name} · 排版小动物 —`, w / 2, h - 40)
}

// === 装饰绘制函数 ===

function drawCatSilhouette(ctx: any, color: string, w: number, h: number) {
  ctx.fillStyle = color + '20'
  // 右上角月亮
  ctx.beginPath()
  ctx.arc(w - 120, 100, 50, 0, Math.PI * 2)
  ctx.fill()
  // 左下角猫耳
  ctx.beginPath()
  ctx.moveTo(40, h - 60)
  ctx.lineTo(80, h - 120)
  ctx.lineTo(120, h - 60)
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(90, h - 60)
  ctx.lineTo(130, h - 120)
  ctx.lineTo(170, h - 60)
  ctx.fill()
}

function drawGeometricLines(ctx: any, color: string, w: number, h: number) {
  ctx.strokeStyle = color + '30'
  ctx.lineWidth = 2
  for (let i = 0; i < 5; i++) {
    ctx.beginPath()
    ctx.moveTo(0, 200 + i * 40)
    ctx.lineTo(w, 200 + i * 40)
    ctx.stroke()
  }
  // 右上角红色方块
  ctx.fillStyle = color + '40'
  ctx.fillRect(w - 160, 60, 100, 100)
}

function drawStampBorder(ctx: any, color: string, w: number, h: number) {
  ctx.strokeStyle = color + '40'
  ctx.lineWidth = 3
  ctx.setLineDash([10, 10])
  ctx.strokeRect(40, 40, w - 80, h - 80)
  ctx.setLineDash([])
  // 邮票齿孔
  ctx.fillStyle = color + '30'
  for (let i = 0; i < 8; i++) {
    ctx.beginPath()
    ctx.arc(60 + i * 130, 20, 6, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(60 + i * 130, h - 20, 6, 0, Math.PI * 2)
    ctx.fill()
  }
}

function drawClassicBorder(ctx: any, accent: string, primary: string, w: number, h: number) {
  ctx.strokeStyle = primary + '40'
  ctx.lineWidth = 4
  ctx.strokeRect(30, 30, w - 60, h - 60)
  ctx.strokeRect(40, 40, w - 80, h - 80)
  // 印泥
  ctx.fillStyle = accent + '60'
  ctx.beginPath()
  ctx.arc(w - 120, h - 120, 40, 0, Math.PI * 2)
  ctx.fill()
}

function drawRainbowStars(ctx: any, w: number, h: number) {
  const colors = ['#FF9FB040', '#FFD93D40', '#7EC8E340', '#A8D8EA40', '#B8A9E840']
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = colors[i % colors.length]
    drawStar(ctx, 60 + Math.random() * (w - 120), 40 + Math.random() * 120, 12 + Math.random() * 16, 5)
  }
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = colors[i % colors.length]
    drawStar(ctx, 60 + Math.random() * (w - 120), h - 160 + Math.random() * 120, 12 + Math.random() * 16, 5)
  }
}

function drawStar(ctx: any, cx: number, cy: number, r: number, points: number) {
  ctx.beginPath()
  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? r : r * 0.4
    const angle = (Math.PI * i) / points - Math.PI / 2
    const x = cx + Math.cos(angle) * radius
    const y = cy + Math.sin(angle) * radius
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
  ctx.fill()
}

function drawMagazineLayout(ctx: any, color: string, w: number, h: number) {
  ctx.strokeStyle = color + '40'
  ctx.lineWidth = 2
  // 顶部分栏线
  ctx.beginPath()
  ctx.moveTo(60, 140)
  ctx.lineTo(w - 60, 140)
  ctx.stroke()
  // 底部分栏线
  ctx.beginPath()
  ctx.moveTo(60, h - 140)
  ctx.lineTo(w - 60, h - 140)
  ctx.stroke()
  // 左侧竖线
  ctx.beginPath()
  ctx.moveTo(60, 140)
  ctx.lineTo(60, h - 140)
  ctx.stroke()
}

function drawCertificateBorder(ctx: any, color: string, w: number, h: number) {
  ctx.strokeStyle = color + '50'
  ctx.lineWidth = 4
  roundRect(ctx, 20, 20, w - 40, h - 40, 8)
  ctx.stroke()
  ctx.lineWidth = 2
  roundRect(ctx, 36, 36, w - 72, h - 72, 4)
  ctx.stroke()
  // 角装饰
  const cornerSize = 30
  const corners = [[36, 36], [w - 36, 36], [36, h - 36], [w - 36, h - 36]]
  ctx.fillStyle = color + '40'
  for (const [cx, cy] of corners) {
    ctx.beginPath()
    ctx.arc(cx, cy, cornerSize / 2, 0, Math.PI * 2)
    ctx.fill()
  }
}

function drawBubbles(ctx: any, color: string, w: number, h: number) {
  ctx.fillStyle = color + '15'
  for (let i = 0; i < 15; i++) {
    ctx.beginPath()
    const r = 20 + Math.random() * 60
    ctx.arc(
      Math.random() * w,
      Math.random() * h,
      r,
      0,
      Math.PI * 2
    )
    ctx.fill()
  }
}

function drawDoodleBorder(ctx: any, color: string, w: number, h: number) {
  ctx.strokeStyle = color + '40'
  ctx.lineWidth = 3
  ctx.setLineDash([15, 8, 4, 8])
  roundRect(ctx, 30, 30, w - 60, h - 60, 20)
  ctx.stroke()
  ctx.setLineDash([])
}

function drawLeafWreath(ctx: any, color: string, w: number, h: number) {
  ctx.fillStyle = color + '25'
  // 顶部花环
  for (let i = 0; i < 8; i++) {
    const angle = Math.PI * 0.15 + (Math.PI * 0.7 * i) / 7
    const cx = w / 2 + Math.cos(angle) * (w * 0.35)
    const cy = 80 + Math.sin(angle) * 40
    ctx.beginPath()
    ctx.ellipse(cx, cy, 20, 12, angle, 0, Math.PI * 2)
    ctx.fill()
  }
  // 底部叶子
  for (let i = 0; i < 6; i++) {
    const angle = Math.PI * 0.2 + (Math.PI * 0.6 * i) / 5
    const cx = w / 2 + Math.cos(angle) * (w * 0.3)
    const cy = h - 80 + Math.sin(angle) * 30
    ctx.beginPath()
    ctx.ellipse(cx, cy, 16, 10, -angle, 0, Math.PI * 2)
    ctx.fill()
  }
}

// === 工具函数 ===

function roundRect(ctx: any, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.arcTo(x + w, y, x + w, y + r, r)
  ctx.lineTo(x + w, y + h - r)
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r)
  ctx.lineTo(x + r, y + h)
  ctx.arcTo(x, y + h, x, y + h - r, r)
  ctx.lineTo(x, y + r)
  ctx.arcTo(x, y, x + r, y, r)
  ctx.closePath()
}

function wrapText(ctx: any, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  const chars = text.split('')
  let line = ''
  let lineY = y
  for (let i = 0; i < chars.length; i++) {
    if (chars[i] === '\n') {
      ctx.fillText(line, x, lineY)
      line = ''
      lineY += lineHeight
      continue
    }
    const testLine = line + chars[i]
    const metrics = ctx.measureText(testLine)
    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line, x, lineY)
      line = chars[i]
      lineY += lineHeight
    } else {
      line = testLine
    }
  }
  ctx.fillText(line, x, lineY)
}
