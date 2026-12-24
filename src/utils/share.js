export function buildShareText(result) {
  return (
    `Я прошёл тест «Какой ты котик?» и мой архетип — ${result.emoji} ` +
    `${result.title}. Суперсила: ${result.superpower} ${result.compliment} ` +
    `А ты какой котик?`
  )
}

export async function shareResult(result) {
  const text = buildShareText(result)

  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({ title: 'Какой ты котик?', text })
      return { ok: true, method: 'native' }
    } catch (err) {
      if (err && err.name === 'AbortError') {
        return { ok: false, method: 'native', aborted: true }
      }
    }
  }

  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    navigator.clipboard.writeText
  ) {
    try {
      await navigator.clipboard.writeText(text)
      return { ok: true, method: 'clipboard' }
    } catch {
      // fallthrough к fallbackCopy
    }
  }

  const copied = fallbackCopy(text)
  return { ok: copied, method: 'fallback' }
}

function fallbackCopy(text) {
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
    return true
  } catch {
    return false
  }
}
