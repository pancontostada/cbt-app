const LETTER_MS = 42
const PAUSE_MS = 280

// Works out when each letter appears, with a beat after punctuation.
export function schedule(text: string) {
  let at = 0
  const words = text.split(' ').map((word) => {
    const letters = [...word].map((letter) => {
      const delay = at
      at += /[.,!?]/.test(letter) ? PAUSE_MS : LETTER_MS
      return { letter, delay }
    })
    at += LETTER_MS
    return letters
  })
  return { words, duration: at }
}

export function streamDuration(text: string) {
  return schedule(text).duration
}
