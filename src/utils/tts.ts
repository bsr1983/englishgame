/** 跨平台文本转语音；失败返回 false，不影响答题流程。 */
export function speak(text: string, lang: string = 'en-US'): Promise<boolean> {
  const content = text.trim()
  if (!content || content.length > 200) return Promise.resolve(false)
  const safeLang = lang === 'en-US' ? lang : 'en-US'

  // #ifdef H5
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    return new Promise(resolve => {
      let settled = false
      const utterance = new SpeechSynthesisUtterance(content)
      const timeout = setTimeout(() => {
        try { window.speechSynthesis.cancel() } catch { /* best effort */ }
        finish(false)
      }, 15000)
      const finish = (ok: boolean) => {
        if (settled) return
        settled = true
        clearTimeout(timeout)
        utterance.onend = null
        utterance.onerror = null
        resolve(ok)
      }
      try {
        utterance.lang = safeLang
        utterance.rate = 0.85
        utterance.pitch = 1
        utterance.onend = () => finish(true)
        utterance.onerror = () => finish(false)
        window.speechSynthesis.cancel()
        window.speechSynthesis.speak(utterance)
      } catch {
        finish(false)
      }
    })
  }
  // #endif

  // #ifdef APP-PLUS
  if (typeof plus !== 'undefined' && plus.speech) {
    return new Promise(resolve => {
      let settled = false
      const timeout = setTimeout(() => finish(false), 10000)
      const finish = (ok: boolean) => {
        if (settled) return
        settled = true
        clearTimeout(timeout)
        resolve(ok)
      }
      try {
        const speech = plus.speech as any
        speech.textToSpeech(
          { content, language: 'en', rate: 0.85 },
          () => finish(true),
          () => finish(false),
        )
      } catch {
        finish(false)
      }
    })
  }
  // #endif

  return playOnlineTTS(content)
}

function playOnlineTTS(text: string): Promise<boolean> {
  return new Promise(resolve => {
    let audio: ReturnType<typeof uni.createInnerAudioContext> | null = null
    let settled = false
    let timeout: ReturnType<typeof setTimeout> | null = null
    const onEnded = () => finish(true)
    const onError = () => finish(false)
    const finish = (ok: boolean) => {
      if (settled) return
      settled = true
      if (timeout) clearTimeout(timeout)
      try {
        const currentAudio = audio as any
        currentAudio?.offEnded?.(onEnded)
        currentAudio?.offError?.(onError)
        currentAudio?.destroy?.()
      } catch { /* platform cleanup is best effort */ }
      resolve(ok)
    }
    try {
      audio = uni.createInnerAudioContext()
      audio.src = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&type=2`
      audio.onEnded(onEnded)
      audio.onError(onError)
      timeout = setTimeout(() => finish(false), 15000)
      audio.play()
    } catch {
      finish(false)
    }
  })
}

export function isTTSAvailable(): boolean {
  // #ifdef H5
  if (typeof window !== 'undefined' && window.speechSynthesis) return true
  // #endif
  // #ifdef APP-PLUS
  if (typeof plus !== 'undefined' && plus.speech) return true
  // #endif
  return true
}
