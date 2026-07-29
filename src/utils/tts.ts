/**
 * 文本转语音工具 - 跨平台兼容
 * H5: Web Speech API
 * App: plus.speech (Android/iOS 原生 TTS)
 */

export function speak(text: string, lang: string = 'en-US') {
  // #ifdef H5
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang
    utterance.rate = 0.85
    utterance.pitch = 1.0
    window.speechSynthesis.speak(utterance)
    return
  }
  // #endif

  // #ifdef APP-PLUS
  if (typeof plus !== 'undefined' && plus.speech) {
    plus.speech.startRecognize = plus.speech.startRecognize // dummy to avoid lint
    // App 端使用原生 TTS
    const options = {
      content: text,
      language: lang === 'en-US' ? 'en' : lang,
      rate: 0.85,
    }
    try {
      ;(plus.speech as any).textToSpeech(options)
    } catch {
      // fallback: 使用 innerAudioContext 播放在线发音
      playOnlineTTS(text)
    }
    return
  }
  // #endif

  // Fallback: 在线发音（适用于不支持本地 TTS 的环境）
  playOnlineTTS(text)
}

function playOnlineTTS(text: string) {
  // 使用浏览器内置音频播放在线 TTS 服务（无需 API key）
  const encoded = encodeURIComponent(text)
  const url = `https://dict.youdao.com/dictvoice?audio=${encoded}&type=2`
  const audio = uni.createInnerAudioContext()
  audio.src = url
  audio.play()
  audio.onEnded(() => audio.destroy())
  audio.onError(() => audio.destroy())
}

/** 检测当前环境是否支持 TTS */
export function isTTSAvailable(): boolean {
  // #ifdef H5
  if (typeof window !== 'undefined' && window.speechSynthesis) return true
  // #endif
  // #ifdef APP-PLUS
  if (typeof plus !== 'undefined') return true
  // #endif
  return true // fallback 在线方案始终可用
}
