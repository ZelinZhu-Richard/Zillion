let audio: AudioContext | undefined
const sequences = {
  tap: [530],
  start: [330, 494, 660],
  time: [440, 330],
  tick: [620],
  find: [660, 880],
  repeat: [330],
  best: [523, 659, 784],
  epic: [659, 784, 988, 1319],
  legend: [523, 659, 784, 1047, 1319, 1568, 2093],
  finish: [392, 494, 587, 784, 988, 1175],
}

export function play(effect: keyof typeof sequences, enabled: boolean) {
  if (!enabled) return
  try {
    const ctx = (audio ??= new AudioContext())
    if (ctx.state === 'suspended') void ctx.resume().catch(() => {})
    const beat = effect === 'finish' ? 0.115 : 0.068
    sequences[effect].forEach((hz, i) => {
      const osc = ctx.createOscillator()
      const volume = ctx.createGain()
      osc.type = i % 2 ? 'triangle' : 'sine'
      const start = ctx.currentTime + i * beat
      osc.frequency.value = hz
      volume.gain.setValueAtTime(0, start)
      volume.gain.linearRampToValueAtTime(effect === 'tick' ? 0.035 : 0.09, start + 0.008)
      volume.gain.exponentialRampToValueAtTime(0.0001, start + beat * 2.6)
      osc.connect(volume).connect(ctx.destination)
      osc.start(start)
      osc.stop(start + beat * 2.8)
    })
  } catch {
    /* Sound is optional. */
  }
}
