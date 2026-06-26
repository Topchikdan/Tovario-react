import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { MessageSquare } from 'lucide-react'
import '../src/UI/Product_card.scss'
import Header from '../src/jsx/Header.jsx'
import Footer from '../src/jsx/Footer.jsx'
import Card from '../src/jsx/Card.jsx'
import Modal from '../src/jsx/Modal.jsx'
import Error_404 from './Error_404.jsx'
import { Arrowbottom, Arrowright, Arrowbutton, Delivery, Home, Star, ArrowrightGrey } from '../src/assets/Icons/Icons-Product_card.jsx'
import { useCart } from '../src/context/CartContext.jsx'
import { PRODUCTS, getProductById } from '../src/data/products.js'
import { handleImageError } from '../src/utils/imageFallback.js'

const SAMPLE_REVIEWS = [
  { name: 'Анна', date: '20 марта', text: 'Прикольная вещица, качество приятно удивило.' },
  { name: 'Дмитрий', date: '18 марта', text: 'Заказывал в подарок — выглядит даже лучше, чем на фото.' },
  { name: 'Ирина', date: '12 марта', text: 'Доставили быстро, упаковка аккуратная, всё работает.' },
  { name: 'Сергей', date: '6 марта', text: 'Пользуюсь второй месяц — никаких претензий, рекомендую.' },
  { name: 'Ольга', date: '28 февраля', text: 'Цена приятно удивила, качество на уровне магазинов подороже.' },
  { name: 'Павел', date: '19 февраля', text: 'Доставка чуть задержалась, но сам товар полностью соответствует описанию.' },
]

const SAMPLE_QUESTIONS = [
  {
    name: 'Виктория',
    date: '22 марта',
    question: 'Подскажите, упаковка подойдёт для подарка или лучше упаковать самостоятельно?',
    answer: 'Товар приходит в аккуратной коробке бренда, для подарка дополнительно упаковывать не обязательно.',
  },
  {
    name: 'Артём',
    date: '15 марта',
    question: 'Есть ли гарантия на товар и куда обращаться при браке?',
    answer: 'Гарантия 12 месяцев от продавца. При браке пишите в поддержку Tovario — поможем с обменом или возвратом.',
  },
  {
    name: 'Мария',
    date: '9 марта',
    question: 'Сколько по факту занимает доставка до регионов?',
    answer: 'В среднем 3–5 дней до крупных городов и до 7 дней в отдалённые регионы.',
  },
]

function formatRub(value) {
  return `${Math.round(value).toLocaleString('ru-RU')} ₽`
}

function Product_card() {
  const { id } = useParams()
  const product = getProductById(id)
  const { cart, addToCart, changeQty, removeFromCart, toggleFavorite, isFavorite, notify } = useCart()
  const [showMore, setShowMore] = useState(false)
  const [qty, setQty] = useState(1)
  const [showAllReviews, setShowAllReviews] = useState(false)
  const [showPhotos, setShowPhotos] = useState(false)
  const [showSimilar, setShowSimilar] = useState(true)
  const [activeTab, setActiveTab] = useState('ratings') // 'ratings' | 'questions'
  const [questions, setQuestions] = useState(SAMPLE_QUESTIONS)
  const [newQuestion, setNewQuestion] = useState('')

  const similar = useMemo(
    () => (product ? PRODUCTS.filter((p) => p.id !== product.id).slice(0, 8) : []),
    [product]
  )

  if (!product) {
    return <Error_404 />
  }

  const favorite = isFavorite(product.id)
  const cartItem = cart.find((item) => item.id === product.id)
  const characteristics = [
    ['Артикул', product.article],
    ['Состав', product.composition],
    ['Количество карманов', product.pockets],
    ['Количество страниц', product.pages],
    ['Страна производства', product.origin],
    ['Комплектация', product.set],
    ['Высота предмета', product.height],
  ]
  const visibleReviews = showAllReviews ? SAMPLE_REVIEWS : SAMPLE_REVIEWS.slice(0, 3)

  function handleAdd() {
    addToCart(product.id, qty)
    setQty(1)
  }

  function handleIncrease() {
    changeQty(product.id, 1)
  }

  function handleDecrease() {
    if (cartItem.qty <= 1) {
      removeFromCart(product.id)
    } else {
      changeQty(product.id, -1)
    }
  }

  function handleFavorite() {
    toggleFavorite(product.id)
  }

  function handleSeller() {
    notify(`Страница продавца «${product.seller}» скоро будет доступна`)
  }

  function handleAskQuestion(event) {
    event.preventDefault()
    if (!newQuestion.trim()) return
    setQuestions((prev) => [
      { name: 'Вы', date: 'сегодня', question: newQuestion.trim(), answer: null },
      ...prev,
    ])
    setNewQuestion('')
    notify('Вопрос отправлен продавцу')
  }

  return (
    <div className="sait page">
      <Header />

      <div className="sait__product-card">
        <div className="sait__product-card-pictures">
          {[0, 1, 2].map((i) => (
            <img
              key={i}
              className="sait__small-pictures"
              src={product.image}
              alt={`${product.title} — фото ${i + 1}`}
              onError={handleImageError}
            />
          ))}
        </div>

        <div className="sait__product-card-picture">
          <img className="sait__big-pictures" src={product.image} alt={product.title} onError={handleImageError} />
        </div>

        <div className="sait__product-card-description">
          <button className="sait__product-card-seller" onClick={handleSeller}>
            {product.seller}<Arrowright />
          </button>

          <p className="sait__product-card-title">{product.title}</p>

          <div className="sait__product-card-review">
            <Star className="sait__product-card-star" />
            <p className="sait__product-card-rating">{product.rating}</p>
            <MessageSquare className="sait__product-card-review-icon" size={13} strokeWidth={1.8} color="#A2A2A2" />
            <p className="sait__product-card-review-text">{product.reviews.toLocaleString('ru-RU')} отзыва</p>
          </div>

          {product.color !== '—' && (
            <div className="sait__product-card-color">
              <p className="sait__product-card-title-color">Цвет:</p>
              <p className="sait__product-card-name-color">{product.color}</p>
            </div>
          )}

          <div className="sait__product-card-choice">
            {[0, 1, 2].map((i) => (
              <img
                key={i}
                className="sait__product-card-choice-image"
                src={product.image}
                alt="Вариант товара"
                onError={handleImageError}
              />
            ))}
          </div>

          <p className="sait__product-card-text">{product.description}</p>

          <div className="sait__product-card-characteristics">
            {characteristics.slice(0, showMore ? characteristics.length : 4).map(([title, value]) => (
              <div className="sait__product-card-characteristic" key={title}>
                <span className="sait__product-card-characteristic-title">{title}</span>
                <span className="sait__product-card-characteristic-distance" aria-hidden="true" />
                <span className="sait__product-card-characteristic-name">{value}</span>
              </div>
            ))}
          </div>

          <button className="sait__product-card-more-features" onClick={() => setShowMore((v) => !v)}>
            {showMore ? 'Скрыть характеристики' : 'Все характеристики'}
            <Arrowbutton className={`sait__product-card-more-arrow${showMore ? ' sait__product-card-more-arrow--open' : ''}`} />
          </button>
        </div>

        <div className="sait__product-card-basket">
          <div className="sait__cart-product-cart-price-tag">
            <p className="sait__cart-product-cart-sale">{formatRub(product.sale)}</p>
            <p className="sait__cart-product-cart-price">{formatRub(product.price)}</p>
            <p className="sait__cart-product-cart-discount">-{product.discount}%</p>
          </div>

          <p className="sait__cart-product-quantity">Осталось {product.stock} шт</p>
          <progress className="sait__cart-product-progress" value={product.stock} max={product.stockMax}></progress>

          {cartItem ? (
            <div className="sait__cart-product-in-cart">
              <span className="sait__cart-product-in-cart-label">В корзине ✓</span>
              <div className="sait__cart-product-in-cart-stepper">
                <button type="button" onClick={handleDecrease} aria-label="Уменьшить количество">
                  −
                </button>
                <span>{cartItem.qty}</span>
                <button type="button" onClick={handleIncrease} aria-label="Увеличить количество">
                  +
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="sait__cart-product-qty-row">
                <span className="sait__cart-product-qty-label">Количество</span>
                <div className="sait__cart-product-qty-control">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Уменьшить количество"
                  >
                    −
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                    aria-label="Увеличить количество"
                  >
                    +
                  </button>
                </div>
              </div>

              <button className="sait__cart-product-in-bascket" onClick={handleAdd}>
                В корзину
              </button>
            </>
          )}

          <button
            className={`sait__cart-product-favorite${favorite ? ' sait__cart-product-favorite--active' : ''}`}
            onClick={handleFavorite}
          >
            {favorite ? 'В избранном ✓' : 'В избранное'}
          </button>

          <div className="sait__cart-product-warehouse">
            <Delivery />
            <span>
              <p className="sait__cart-product-data-delivery">23 марта</p>
              <p className="sait__cart-product-where-delivery">склад Tovario</p>
            </span>
          </div>

          <div className="sait__cart-product-who">
            <Home />
            <span>
              <p className="sait__cart-product-data-storage">Официальный магазин {product.seller}®</p>
            </span>
          </div>
        </div>
      </div>

      <div className="sait__product-reviews">
        <div className="sait__cart-product-assessments-and-questions">
          <button
            type="button"
            className={`sait__cart-product-assessments-action${activeTab === 'ratings' ? ' sait__cart-product-tab--active' : ''}`}
            onClick={() => setActiveTab('ratings')}
          >
            <p className="sait__cart-product-assessments">Оценки</p>
            <p className="sait__cart-product-assessments-number">{Math.round(product.reviews * 0.1)}</p>
          </button>
          <button
            type="button"
            className={`sait__cart-product-questions-action${activeTab === 'questions' ? ' sait__cart-product-tab--active' : ''}`}
            onClick={() => setActiveTab('questions')}
          >
            <p className="sait__cart-product-questions">Вопросы</p>
            <p className="sait__cart-product-questions-number">{questions.length}</p>
          </button>
        </div>

        {activeTab === 'ratings' ? (
          <>
            <div className="sait__cart-product-rating">
              <p className="sait__cart-product-rating-number">{product.rating}</p>
              <div className="sait__cart-product-star-rating">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} />
                ))}
              </div>
              <p className="sait__cart-product-reviews">{product.reviews.toLocaleString('ru-RU')} отзывов</p>
              <button className="sait__cart-product-all-reviews" onClick={() => setShowPhotos(true)}>
                Смотреть все фото
              </button>
              <ArrowrightGrey className="sait__cart-product-all-photos" />
            </div>

            <div className="sait__cart-product-photos">
              {PRODUCTS.slice(0, 8).map((p) => (
                <button key={p.id} className="sait__review-picture-btn" onClick={() => setShowPhotos(true)}>
                  <img className="sait__review-picture" src={p.image} alt="Фото отзыва" onError={handleImageError} />
                </button>
              ))}
            </div>

            <div className="sait__cart-product-all-responses">
              {visibleReviews.map((review) => (
                <div className="sait__cart-product-response" key={review.name}>
                  <div className="sait__cart-product-response-heading">
                    <p className="sait__cart-product-name">{review.name}</p>
                    <p className="sait__cart-product-data">{review.date}</p>
                    <div className="sait__cart-product-stars-review">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star className="sait__cart-product-star-review" key={i} />
                      ))}
                    </div>
                  </div>
                  <p className="sait__cart-product-review">{review.text}</p>
                </div>
              ))}
            </div>

            {!showAllReviews && (
              <button className="sait__cart-product-to-all-reviews" onClick={() => setShowAllReviews(true)}>
                Смотреть все отзывы
              </button>
            )}
          </>
        ) : (
          <>
            <form className="sait__cart-product-ask-form" onSubmit={handleAskQuestion}>
              <input
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder="Задайте вопрос о товаре..."
                type="text"
              />
              <button type="submit">Спросить</button>
            </form>

            <div className="sait__cart-product-questions-list">
              {questions.map((q, i) => (
                <div className="sait__cart-product-question" key={`${q.name}-${i}`}>
                  <div className="sait__cart-product-question-heading">
                    <p className="sait__cart-product-name">{q.name}</p>
                    <p className="sait__cart-product-data">{q.date}</p>
                  </div>
                  <p className="sait__cart-product-question-text">{q.question}</p>
                  {q.answer ? (
                    <p className="sait__cart-product-question-answer">
                      <span>Ответ продавца:</span> {q.answer}
                    </p>
                  ) : (
                    <p className="sait__cart-product-question-pending">Ожидает ответа продавца</p>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Похожие */}
      <div className="sait__similar">
        <button
          type="button"
          className="sait__similar-text-icon"
          onClick={() => setShowSimilar((v) => !v)}
          aria-expanded={showSimilar}
        >
          <h2 className="sait__text-similar">Похожие товары</h2>
          <Arrowbottom className={`sait__similar-icon${showSimilar ? ' sait__similar-icon--open' : ''}`} />
        </button>

        {showSimilar && (
          <div className="sait__cart-product-catalog">
            <div className="sait__cart-product-sector">
              {similar.map((p) => (
                <Card key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />

      {showPhotos && (
        <Modal title="Фото покупателей" onClose={() => setShowPhotos(false)} wide>
          <div className="photo-lightbox">
            {PRODUCTS.map((p) => (
              <img key={p.id} src={p.image} alt={p.title} onError={handleImageError} />
            ))}
          </div>
        </Modal>
      )}
    </div>
  )
}

export default Product_card
