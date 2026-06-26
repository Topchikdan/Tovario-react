import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import '../src/UI/Main_page.scss'
import Header from '../src/jsx/Header.jsx'
import Footer from '../src/jsx/Footer.jsx'
import Card from '../src/jsx/Card.jsx'
import { Arrowright, Arrowleft } from '../src/assets/Icons/Icons-Main_page.jsx'
import { PRODUCTS } from '../src/data/products.js'

const SLIDES = [
  {
    title: 'Скидки до −76% на тысячи товаров',
    subtitle: 'Каждый день новые выгодные предложения от проверенных продавцов',
    from: '#26C5BF',
    to: '#188EAF',
  },
  {
    title: 'Бесплатная доставка от 999 ₽',
    subtitle: 'Привезём заказ на ваш склад Tovario уже на следующий день',
    from: '#865BBF',
    to: '#5B3F8C',
  },
  {
    title: 'Новинки техники и аксессуаров',
    subtitle: 'Соберите подборку любимых вещей и следите за изменением цены',
    from: '#F0A35B',
    to: '#D46E60',
  },
]

const SECTIONS = [
  { title: 'Рекомендуем', items: [0, 1, 2, 3] },
  { title: 'Популярное', items: [4, 5, 6, 7] },
  { title: 'Новинки', items: [8, 9, 10, 11] },
  { title: 'Выгодные предложения', items: [1, 4, 9, 0] },
]

function Main_page() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    if (query) return // не крутим баннер, когда показываем результаты поиска
    const timer = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 6000)
    return () => clearInterval(timer)
  }, [query])

  const results = useMemo(() => {
    if (!query) return null
    const q = query.trim().toLowerCase()
    return PRODUCTS.filter((p) => p.title.toLowerCase().includes(q) || p.seller.toLowerCase().includes(q))
  }, [query])

  function prevSlide() {
    setSlide((s) => (s - 1 + SLIDES.length) % SLIDES.length)
  }
  function nextSlide() {
    setSlide((s) => (s + 1) % SLIDES.length)
  }

  function clearSearch() {
    setSearchParams({})
  }

  return (
    <div className="sait-MainPage page">
      <Header />

      {!query && (
        <div className="sait-MainPage__banner1">
          <div className="sait-MainPage__banner">
            <div
              className="sait-MainPage__banner-track"
              style={{ transform: `translateX(-${slide * 100}%)` }}
            >
              {SLIDES.map((s, i) => (
                <div
                  key={i}
                  className="sait-MainPage__banner-slide"
                  style={{ background: `linear-gradient(120deg, ${s.from}, ${s.to})` }}
                >
                  <div className="sait-MainPage__banner-text">
                    <h2 className="sait-MainPage__banner-title">{s.title}</h2>
                    <p className="sait-MainPage__banner-subtitle">{s.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="sait-MainPage__arrow-left" onClick={prevSlide} aria-label="Предыдущий слайд">
              <Arrowleft />
            </button>

            <button className="sait-MainPage__arrow-right" onClick={nextSlide} aria-label="Следующий слайд">
              <Arrowright />
            </button>

            <div className="sait-MainPage__banner-dots">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  className={`sait-MainPage__banner-dot${i === slide ? ' sait-MainPage__banner-dot--active' : ''}`}
                  onClick={() => setSlide(i)}
                  aria-label={`Слайд ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="sait-MainPage__catalog">
        {query ? (
          <div className="sait-MainPage__sector-block">
            <div className="sait-MainPage__sector-heading">
              <h2 className="sait-MainPage__sector-title">Результаты по запросу «{query}»</h2>
              <button className="sait-MainPage__clear-search" onClick={clearSearch}>
                Очистить
              </button>
            </div>
            {results.length > 0 ? (
              <div className="sait-MainPage__sector">
                {results.map((p) => (
                  <Card key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <h3 className="empty-state__title">Ничего не нашлось</h3>
                <p className="empty-state__text">
                  Попробуйте изменить запрос или посмотрите каталог ниже.
                </p>
                <button className="empty-state__link" onClick={clearSearch}>
                  Показать весь каталог →
                </button>
              </div>
            )}
          </div>
        ) : (
          SECTIONS.map((section) => (
            <div className="sait-MainPage__sector-block" key={section.title}>
              <h2 className="sait-MainPage__sector-title">{section.title}</h2>
              <div className="sait-MainPage__sector">
                {section.items.map((idx) => (
                  <Card key={`${section.title}-${idx}`} product={PRODUCTS[idx]} />
                ))}
              </div>
            </div>
          ))
        )}
      </div>
      <Footer />
    </div>
  )
}

export default Main_page
