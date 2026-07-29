export function playChime() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)()
  const now = ctx.currentTime

  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = "sine"
  osc.frequency.setValueAtTime(880, now) // A5 — a clean, bell-like pitch

  // Volume envelope: quick attack, slow decay — this is what makes it
  // sound like a struck bell ("ting") instead of a harsh beep
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.3, now + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + 1.4)
}