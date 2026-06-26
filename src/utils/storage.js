// Маленькие хелперы для сохранения состояния в localStorage.
// Оборачиваем в try/catch — localStorage может быть недоступен (приватный
// режим, отключённые cookies/storage и т.д.), и тогда сайт должен просто
// продолжать работать без сохранения, а не падать.
const STORAGE_PREFIX = 'tovario:'

export function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function saveState(key, value) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value))
  } catch {
    // игнорируем — сохранение не критично для работы сайта
  }
}
