import { Text, TextProps } from 'react-native'
import * as Haptics from 'expo-haptics'

export const ink = '#112139'
export const blue = '#1359e7'
export const muted = '#586980'
export const paper = '#f2f5fa'

export function Label({ bold, style, ...props }: TextProps & { bold?: boolean }) {
  return <Text {...props} style={[{ color: ink, fontFamily: bold ? 'Extra' : 'Semi', fontSize: 14 }, style]} />
}

export function buzz(kind: 'open' | 'close' | 'select' | 'done') {
  const pulse = kind === 'select' ? Haptics.selectionAsync()
    : kind === 'done' ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
    : Haptics.impactAsync(kind === 'open' ? Haptics.ImpactFeedbackStyle.Medium : Haptics.ImpactFeedbackStyle.Light)
  void pulse.catch(() => {}) // Some devices do not expose a haptic engine.
}
