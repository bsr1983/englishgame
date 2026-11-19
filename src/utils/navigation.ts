function reportNavigationFailure() {
  if (typeof console !== 'undefined' && console.warn) console.warn('[navigation] failed')
  uni.showToast({ title: '暂时无法打开，请返回首页', icon: 'none' })
}

export function safeNavigateTo(url: string): boolean {
  try {
    uni.navigateTo({ url, fail: reportNavigationFailure })
    return true
  } catch {
    reportNavigationFailure()
    return false
  }
}

export function safeRedirectTo(url: string): boolean {
  try {
    uni.redirectTo({ url, fail: reportNavigationFailure })
    return true
  } catch {
    reportNavigationFailure()
    return false
  }
}

export function safeSwitchTab(url: string): boolean {
  try {
    uni.switchTab({ url, fail: reportNavigationFailure })
    return true
  } catch {
    reportNavigationFailure()
    return false
  }
}
