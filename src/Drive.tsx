import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg'

// All parts share a 390 x 192 artboard, including the compact version in the sheet.
function Wheel({ x }: { x: number }) {
  return (
    <G transform={`translate(${x} 138)`}>
      <Circle r={23} fill="#101825" />
      <Circle r={17} fill="#263441" stroke="#111927" strokeWidth={2} />
      <Circle r={15} stroke="#cdd7db" strokeWidth={1.5} />
      <Path d="M-11 -7L-6 -5V6L-11 8Z" fill="#ff563e" />
      {[0, 72, 144, 216, 288].map(d => (
        <Path key={d} transform={`rotate(${d})`} d="M-3 -1L-6 -13L-4 -14L0 -5L4 -14H6L2 -1Z" fill="#dbe1e6" />
      ))}
      <Circle r={4.5} fill="#243044" stroke="#aab9c5" />
      <Circle r={1.8} fill="#e1e9f1" />
    </G>
  )
}

export default function Drive() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 390 192" preserveAspectRatio="xMidYMid slice"
      accessible accessibilityLabel="Niebieski Golf na tle gór o świcie">
      <Defs>
        <LinearGradient id="sky" x2="0" y2="100%">
          <Stop stopColor="#c3e3ed" />
          <Stop offset="0.62" stopColor="#ffe7c2" />
        </LinearGradient>
        <LinearGradient id="paint" x2="0" y2="100%">
          <Stop stopColor="#80ceff" />
          <Stop offset="0.45" stopColor="#247aff" />
          <Stop offset="0.56" stopColor="#155ee8" />
          <Stop offset="0.87" stopColor="#073996" />
          <Stop offset="1" stopColor="#0d51c1" />
        </LinearGradient>
      </Defs>
      <Rect width={390} height={192} fill="url(#sky)" />
      <Circle cx={282} cy={48} r={32} fill="#fff9dc" />
      <Path d="M0 74L49 42L67 51L122 16L161 52L191 39L244 79L330 37L390 82V126H0Z" fill="#aac4c9" />
      <Path d="M88 38L122 16L149 41L131 33L125 37L116 27Z M310 47L330 37L357 58L330 46L326 50Z" fill="#fffae7" />
      <Path d="M0 35L54 61L94 51L179 95L221 77L268 87L340 61L390 40V140H0Z" fill="#77a3a8" />
      <Path d="M0 64L98 98L268 112L390 72V143H0Z" fill="#406e78" />
      {[5, 23, 38, 59, 73, 89, 296, 313, 328, 346, 357, 376, 389].map((x,i) => (
        <Path key={x} transform={`translate(${x} 126) scale(${0.52 + ((i*7)%5)*0.13})`}
          d="M0 -69L-12 -38H-7L-19 -16H-12L-23 0H23L12 -16H19L7 -38H12Z" fill="#284c56" />
      ))}
      <Rect y={124} width={390} height={68} fill="#344454" />
      <Path d="M0 130H390 M0 134H390" stroke="#a4b9b9" strokeWidth={2} />
      <Path d="M0 178H390" stroke="#ffe0a2" strokeWidth={4} strokeDasharray="64 32" />
      <Ellipse cx={193} cy={156} rx={144} ry={8} fill="#172333" />
      <Path d="M59 141L69 106L309 111L327 140L313 149H70Z" fill="#101c2d" />
      <Path d="M57 136L59 105L72 78L68 73L88 71Q138 64 188 70Q205 72 249 99L305 108Q322 112 326 125L330 141L323 146H297C301 99 240 102 244 146H136C140 101 79 101 83 145L63 142Z" fill="url(#paint)" stroke="#123e89" strokeWidth={1.4} />
      <Path d="M80 79Q134 70 188 76Q203 78 237 100L92 99L77 92Z" fill="#142738" stroke="#bce3fb" strokeWidth={1.6} />
      <Path d="M88 80L136 76L109 96H97Z M163 76L188 78L158 98H139Z M189 78L201 83L183 98H164Z" fill="#36536a" />
      <Path d="M148 74L150 99M91 77L98 99" stroke="#111e2a" strokeWidth={6} />
      <Path d="M149 101L152 136H222L227 103 M100 100L108 110 M151 136L134 111" fill="none" stroke="#113578" strokeWidth={1} />
      <Path d="M73 105L239 104L304 111L243 108L82 107Z M136 139L239 136L236 140H138Z" fill="#80c9ff" />
      <Path d="M104 110H114M163 110H173" stroke="#122d60" strokeWidth={2.8} strokeLinecap="round" />
      <Path d="M211 100L212 94Q225 92 226 99L223 103H214Z" fill="#11253b" />
      <Path d="M60 106L85 108L79 116L59 114Z" fill="#fd4b4d" stroke="#8a2237" />
      <Path d="M294 112L318 115L324 123L304 122Z" fill="#e7fcff" stroke="#153552" strokeWidth={1.5} />
      <Path d="M305 128L327 126L329 140H308Z M58 132L75 134L73 140L58 137Z" fill="#142439" />
      <Path d="M305 128L327 126" stroke="#ff6453" strokeWidth={2} />
      <Wheel x={109} />
      <Wheel x={270} />
    </Svg>
  )
}
