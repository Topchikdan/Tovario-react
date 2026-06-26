// Если фото товара не загрузилось (битая ссылка, нет сети и т.д.),
// подставляем нейтральную заглушку вместо «битой картинки» браузера.
const FALLBACK_SRC = '/assets/brand/image-fallback.svg'

export function handleImageError(event) {
  if (event.target.src.endsWith(FALLBACK_SRC)) return // не уходим в бесконечный цикл onError
  event.target.src = FALLBACK_SRC
}
