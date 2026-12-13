import { useEffect, useRef, useState } from 'react'
import { AccessibilityInfo, Animated, Modal, PanResponder, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Fuel, Wrench, X } from 'lucide-react-native'
import Drive from './Drive'
import { costs, monthAt, number, peak, tips, total } from './model'
import { blue, buzz, ink, Label, muted, paper } from './ui'

type Props = { tip: number; onClosed: () => void }

export default function CostSheet({ tip, onClosed }: Props) {
  const { height } = useWindowDimensions()
  const insets = useSafeAreaInsets()
  const y = useRef(new Animated.Value(height)).current
  const closing = useRef(false)
  const reduced = useRef(false)
  const [selected, select] = useState(costs.length - 1)
  const current = costs[selected]!
  const today = new Date()
  const month = monthAt(selected, today)

  function settle() {
    if (reduced.current) y.setValue(0)
    else Animated.spring(y, { toValue: 0, stiffness: 245, damping: 27, mass: 0.9, useNativeDriver: true }).start()
  }

  useEffect(() => {
    let active = true
    AccessibilityInfo.isReduceMotionEnabled().then(value => {
      if (active && !closing.current) {
        reduced.current = value
        settle()
      }
    })
    return () => { active = false }
  }, [])

  function close() {
    if (closing.current) return
    closing.current = true
    buzz('close')
    Animated.timing(y, { toValue: height, duration: reduced.current ? 0 : 225, useNativeDriver: true })
      .start(onClosed)
  }

  const drag = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: (_, g) => g.dy > 5 && Math.abs(g.dx) < g.dy,
    onPanResponderMove: (_, g) => y.setValue(Math.max(g.dy, 0)),
    onPanResponderRelease: (_, g) => g.dy > 95 || g.vy > 1.1 ? close() : settle(),
    onPanResponderTerminate: settle,
  })
  const dim = y.interpolate({ inputRange: [0, height], outputRange: [0.46, 0], extrapolate: 'clamp' })
  return (
    <Modal transparent statusBarTranslucent animationType="none" onRequestClose={close}>
      <View style={s.overlay} accessibilityViewIsModal>
        <Animated.View style={[StyleSheet.absoluteFill, { opacity: dim, backgroundColor: '#0a172a' }]} />
        <Pressable style={StyleSheet.absoluteFill} onPress={close} accessible={false} />
        <Animated.View style={[s.sheet, { maxHeight: height - insets.top - 16, transform: [{ translateY: y }] }]}>
          <View {...drag.panHandlers} collapsable={false} style={s.grip}>
            <View style={s.handle} />
            <View style={s.row}>
              <Label bold style={s.title}>Koszty auta</Label>
              <Pressable accessibilityRole="button" accessibilityLabel="Zamknij koszty" onPress={close} style={s.close}>
                <X size={21} color={ink} />
              </Pressable>
            </View>
          </View>
          <ScrollView bounces={false} contentContainerStyle={{ paddingBottom: 26 + insets.bottom }}>
            <View style={s.info}>
              <View style={s.picture}><Drive /></View>
              <Label style={s.tip}>{tips[tip]}</Label>
            </View>
            <View style={[s.row, { marginTop: 16 }]} accessibilityLiveRegion="polite">
              <Label bold style={s.amount}>{number(total(current))} zł</Label>
              <Label style={{ color: muted }}>{month.toLocaleDateString('pl-PL', { month: 'long', year: 'numeric' })}</Label>
            </View>
            <View style={s.bars}>
              {costs.map((row, i) => {
                const date = monthAt(i, today)
                const active = selected === i
                return (
                  <Pressable key={i} style={s.slot} accessibilityRole="button" accessibilityState={{ selected: active }}
                    accessibilityLabel={date.toLocaleDateString('pl-PL', { month: 'long' }) + ', ' + total(row) + ' zł'}
                    onPress={() => {
                      if (!active) { select(i); buzz('select') }
                    }}>
                    <View style={[s.bar, { height: 118 * total(row) / peak, backgroundColor: active ? blue : '#dce6f6' }]} />
                    <Label bold={active} style={{ color: active ? blue : muted, fontSize: 13 }}>
                      {date.toLocaleDateString('pl-PL', { month: 'short' }).replace('.', '')}
                    </Label>
                  </Pressable>
                )
              })}
            </View>
            <View style={s.split}>
              <View style={s.line}><Fuel size={18} color={muted} /><Label>Paliwo</Label>
                <Label bold style={s.value}>{number(current.fuel)} zł</Label></View>
              <View style={s.line}><Wrench size={18} color={muted} /><Label>Serwis</Label>
                <Label bold style={s.value}>{number(current.service)} zł</Label></View>
            </View>
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  )
}

const s = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end' },
  sheet: { borderTopLeftRadius: 30, borderTopRightRadius: 30, backgroundColor: 'white', paddingHorizontal: 22,
    width: '100%', maxWidth: 540, alignSelf: 'center' },
  grip: { paddingTop: 10, paddingBottom: 14 },
  handle: { alignSelf: 'center', backgroundColor: '#c8d2df', height: 5, width: 44, borderRadius: 4, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' },
  title: { fontSize: 24, letterSpacing: -0.8 },
  close: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: paper },
  info: { backgroundColor: paper, flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 18, gap: 12 },
  picture: { width: 100, height: 60, borderRadius: 12, overflow: 'hidden' },
  tip: { flex: 1, fontSize: 13, lineHeight: 18 },
  amount: { fontSize: 32, letterSpacing: -1.2 },
  bars: { flexDirection: 'row', marginTop: 14, marginBottom: 22 },
  slot: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', gap: 7 },
  bar: { width: '66%', borderRadius: 9 },
  split: { gap: 16, paddingTop: 18, borderTopColor: '#dce4ef', borderTopWidth: 1 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  value: { marginLeft: 'auto', fontSize: 16 },
})
