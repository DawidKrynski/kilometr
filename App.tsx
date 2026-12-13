import { useEffect, useRef, useState } from 'react'
import { ActivityIndicator, AppState, Pressable, ScrollView, StyleSheet, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { StatusBar } from 'expo-status-bar'
import { useFonts } from 'expo-font'
import { Manrope_600SemiBold } from '@expo-google-fonts/manrope/600SemiBold'
import { Manrope_800ExtraBold } from '@expo-google-fonts/manrope/800ExtraBold'
import { ArrowUpRight, ChartNoAxesColumn, Check, CircleCheck, Droplet, Gauge, ScanLine, ShieldCheck } from 'lucide-react-native'
import Drive from './src/Drive'
import CostSheet from './src/CostSheet'
import { car, costs, countdown, dueDate, remaining, Id, nextTip, number, readDone, reminders, toggle, total } from './src/model'
import { blue, buzz, Label, muted, paper } from './src/ui'

const icons = { oil: Droplet, inspection: ScanLine, policy: ShieldCheck }
const startKey = 'kilometr:start:v1'
const storageKey = 'kilometr:done:v1'

export default function App() {
  const [fonts, fontError] = useFonts({ Semi: Manrope_600SemiBold, Extra: Manrope_800ExtraBold })
  const [done, setDone] = useState<Id[] | null>(null)
  const [start, setStart] = useState(() => new Date())
  const [today, setToday] = useState(() => new Date())
  const [storageError, setStorageError] = useState(false)
  const [tip, setTip] = useState<number | null>(null)
  const previous = useRef(-1)
  useEffect(() => {
    const resume = AppState.addEventListener('change', state => {
      if (state === 'active') setToday(new Date())
    })
    Promise.all([AsyncStorage.getItem(storageKey), AsyncStorage.getItem(startKey)])
      .then(async ([value, saved]) => {
        setDone(readDone(value))
        if (saved && Number.isFinite(Date.parse(saved))) setStart(new Date(saved))
        else await AsyncStorage.setItem(startKey, start.toISOString())
      }).catch(() => {
        setDone(current => current ?? [])
        setStorageError(true)
      })
    return () => resume.remove()
  }, [])

  if ((!fonts && !fontError) || !done) return <ActivityIndicator style={{ flex: 1 }} color={blue} />
  const allDone = done.length === reminders.length
  const month = today.toLocaleDateString('pl-PL', { month: 'long' })
  const latest = costs[costs.length - 1]!

  function change(id: Id) {
    if (!done) return
    const updated = toggle(done, id)
    setDone(updated)
    buzz(updated.includes(id) ? 'done' : 'select')
    AsyncStorage.setItem(storageKey, JSON.stringify(updated))
      .then(() => setStorageError(false)).catch(() => setStorageError(true))
  }

  function show() {
    previous.current = nextTip(previous.current)
    setTip(previous.current)
    buzz('open')
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={{ flex: 1, backgroundColor: paper }}>
        <ScrollView contentContainerStyle={s.page} showsVerticalScrollIndicator={false}>
          <View style={[s.row, { marginBottom: 18 }]}>
            <View style={s.brand}>
              <View style={s.stripe} /><View style={[s.stripe, { opacity: 0.55 }]} />
              <Label bold style={s.logo}>Kilometr</Label>
            </View>
            <View style={s.plate}>
              <View style={s.plateBand} /><Label bold style={s.plateText}>{car.plate}</Label>
            </View>
          </View>
          <View style={s.card}>
            <View style={s.art}><Drive /></View>
            <View style={[s.row, s.spec]}>
              <View>
                <Label style={s.small}>{car.make}</Label>
                <Label bold style={s.head}>{car.name}</Label>
              </View>
              <View style={s.km}>
                <Gauge size={17} color={muted} />
                <Label bold>{number(car.km)} km</Label>
              </View>
            </View>
          </View>

          <View style={[s.row, s.section]}>
            <Label bold style={s.title}>Do zrobienia</Label>
            <Label style={{ color: muted }}>{done.length} z {reminders.length} gotowe</Label>
          </View>
          <View style={s.card}>
            {reminders.map((item, i) => {
              const checked = done.includes(item.id)
              const Icon = icons[item.id]
              const days = remaining(item.days, start, today)
              const soon = days <= 7 && !checked
              const hint = checked ? 'Zrobione' : dueDate(item.days, start) + '  ·  ' + countdown(days)
              return (
                <Pressable key={item.id} accessibilityRole="checkbox" accessibilityState={{ checked }}
                  accessibilityLabel={item.name + ', ' + hint}
                  accessibilityHint={checked ? 'Cofnij wykonanie' : 'Oznacz jako zrobione'}
                  onPress={() => change(item.id)} style={({ pressed }) => [s.task, i > 0 && s.divider, pressed && s.pressed]}>
                  <View style={[s.icon, soon && { backgroundColor: '#fff1de' }]}>
                    <Icon size={20} color={soon ? '#af5600' : muted} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Label bold style={[s.name, checked && s.completed]}>{item.name}</Label>
                    <Label style={[s.small, soon && { color: '#a44b00' }]}>{hint}</Label>
                  </View>
                  <View style={[s.box, checked && s.checked]}>
                    {checked && <Check size={16} color="white" strokeWidth={3} />}
                  </View>
                </Pressable>
              )
            })}
          </View>
          {allDone && <View style={s.success}><CircleCheck size={18} color="#087358" />
            <Label bold style={{ color: '#087358' }}>Wszystko załatwione</Label></View>}
          {storageError && <Label style={{ color: '#a44b00' }}>Zmiany dostępne tylko do zamknięcia aplikacji.</Label>}
          <Pressable style={({ pressed }) => [s.cta, pressed && s.pressed]} onPress={show}
            accessibilityRole="button" accessibilityLabel="Pokaż koszty auta z ostatnich sześciu miesięcy">
            <View style={s.costIcon}><ChartNoAxesColumn color="white" size={23} strokeWidth={2.6} /></View>
            <View style={{ flex: 1 }}>
              <Label style={{ color: '#e1ecff', fontSize: 13 }}>Koszty auta  ·  {month}</Label>
              <Label bold style={[s.head, { color: 'white' }]}>{number(total(latest))} zł</Label>
            </View>
            <ArrowUpRight color="white" size={26} />
          </Pressable>
        </ScrollView>
        {tip !== null && <CostSheet tip={tip} onClosed={() => setTip(null)} />}
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const s = StyleSheet.create({
  page: { width: '100%', maxWidth: 540, alignSelf: 'center', paddingHorizontal: 18, paddingTop: 16, paddingBottom: 26 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brand: { flexDirection: 'row', alignItems: 'center', paddingLeft: 4, gap: 3 },
  stripe: { width: 7, height: 20, borderRadius: 2, backgroundColor: blue, transform: [{ skewX: '-22deg' }] },
  logo: { fontSize: 22, letterSpacing: -1, marginLeft: 5 },
  plate: { flexDirection: 'row', borderWidth: 1, borderColor: '#ced7e3', borderRadius: 6, overflow: 'hidden', backgroundColor: 'white' },
  plateBand: { width: 7, backgroundColor: blue },
  plateText: { paddingVertical: 3, paddingHorizontal: 7, fontSize: 12, letterSpacing: 0.7 },
  card: { borderRadius: 23, overflow: 'hidden', backgroundColor: 'white' },
  art: { aspectRatio: 390 / 192, width: '100%' },
  spec: { paddingHorizontal: 18, paddingVertical: 14 },
  head: { fontSize: 23, letterSpacing: -0.8 },
  km: { flexDirection: 'row', gap: 6, alignItems: 'center', backgroundColor: paper, padding: 9, borderRadius: 12 },
  section: { marginTop: 22, marginBottom: 12 },
  title: { fontSize: 20, letterSpacing: -0.65 },
  task: { paddingHorizontal: 16, paddingVertical: 13, flexDirection: 'row', gap: 13, alignItems: 'center', minHeight: 71 },
  icon: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: paper },
  divider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#dce4ef' },
  name: { fontSize: 15, letterSpacing: -0.3 },
  small: { color: muted, fontSize: 13 },
  completed: { textDecorationLine: 'line-through', color: muted },
  box: { width: 23, height: 23, borderRadius: 8, borderWidth: 1.6, borderColor: '#b2c0d0', alignItems: 'center', justifyContent: 'center' },
  checked: { backgroundColor: '#087358', borderColor: '#087358' },
  success: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 14 },
  cta: { backgroundColor: blue, borderRadius: 23, marginTop: 18, flexDirection: 'row', gap: 14, alignItems: 'center', padding: 18 },
  costIcon: { width: 46, height: 46, alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: '#3977ed' },
  pressed: { opacity: 0.78 },
})
