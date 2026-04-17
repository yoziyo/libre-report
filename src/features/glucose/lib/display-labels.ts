import type { EventTag, GlucoseSource } from '../types'

export function getSourceLabel(source: GlucoseSource) {
  switch (source) {
    case 'historical':
      return '자동 기록 혈당'
    case 'scan':
      return '직접 확인 혈당'
    default:
      return source
  }
}

export function getEventTagLabel(tag: EventTag) {
  switch (tag) {
    case 'meal':
      return '식사'
    case 'exercise':
      return '운동'
    case 'fingerstick':
      return '손끝채혈'
    case 'fasting':
      return '공복'
    case 'note':
      return '메모'
    default:
      return tag
  }
}
