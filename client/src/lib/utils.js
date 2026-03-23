import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function generatePsychedelicGradient() {
  const gradients = [
    'bg-gradient-to-br from-purple-600 via-pink-500 to-blue-500',
    'bg-gradient-to-tr from-blue-600 via-green-500 to-yellow-500',
    'bg-gradient-to-bl from-red-600 via-purple-500 to-indigo-500',
    'bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500',
    'bg-gradient-to-tl from-green-500 via-blue-500 to-purple-500'
  ]
  return gradients[Math.floor(Math.random() * gradients.length)]
}

export function generateChaosTransform() {
  const transforms = [
    'rotate(1deg) scale(1.02)',
    'rotate(-1deg) scale(0.98)',
    'skewX(1deg) translateY(-2px)',
    'skewY(-1deg) translateX(2px)',
    'rotate(2deg) skewX(-1deg)'
  ]
  return transforms[Math.floor(Math.random() * transforms.length)]
}

export function createLiquidAnimation(duration = 3) {
  return {
    animation: `liquid ${duration}s ease-in-out infinite`,
    backgroundSize: '200% 200%',
    backgroundPosition: '0% 50%'
  }
}

export function generateNeonColors() {
  const neonPalettes = [
    { primary: '#FF006E', secondary: '#8338EC', accent: '#3A86FF' },
    { primary: '#06FFB4', secondary: '#FFBE0B', accent: '#FB5607' },
    { primary: '#C77DFF', secondary: '#7209B7', accent: '#560BAD' },
    { primary: '#FF4365', secondary: '#00D9FF', accent: '#FFE66D' }
  ]
  return neonPalettes[Math.floor(Math.random() * neonPalettes.length)]
}

export function createFractalPattern(iterations = 3) {
  const patterns = []
  for (let i = 0; i < iterations; i++) {
    patterns.push({
      scale: Math.pow(0.5, i),
      rotation: i * 45,
      opacity: 1 - (i * 0.3)
    })
  }
  return patterns
}

export function generateSynestheticColor(hue) {
  const colorMap = {
    'bass': { hue: 280, saturation: 80, lightness: 50 },
    'mid': { hue: 180, saturation: 70, lightness: 60 },
    'treble': { hue: 60, saturation: 90, lightness: 55 },
    'harmony': { hue: 320, saturation: 75, lightness: 58 }
  }
  return colorMap[hue] || colorMap['harmony']
}
