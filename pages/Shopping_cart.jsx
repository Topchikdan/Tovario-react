import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import '../src/UI/Shopping_cart.scss'
import Header from '../src/jsx/Header.jsx'
import Footer from '../src/jsx/Footer.jsx'
import Card from '../src/jsx/Card.jsx'
import { Arrowbottom, Arrowright, Heart, Trashcan, Tick, Minus, Plus } from '../src/assets/Icons/Icons-Shopping_cart.jsx'
import { useCart } from '../src/context/CartContext.jsx'
import { PRODUCTS } from '../src/data/products.js'
import { handleImageError } from '../src/utils/imageFallback.js'

function formatRub(value) {
  return `${Math.round(value).toLocaleString('ru-RU')} ₽`
}

function Shopping_cart() {
  const {
    cart,
    cartCount,
    selectedSummary,
    changeQty,
    removeFromCart,
    toggleSelected,
    toggleFavorite,
    isFavorite,
    placeOrder,
    notify,
    deliveryAddress,
    deliveryDate,
  } = useCart()

  const similar = useMemo(() => {
    const inCart = new Set(cart.map((item) => item.id))
    return PRODUCTS.filter((p) => !inCart.has(p.id)).slice(0, 8)
  }, [cart])

  const [showSimilar, setShowSimilar] = useState(true)

  function handleBuy() {
    if (selectedSummary.count === 0) {
      notify('Выберите хотя бы один товар для заказа')
      return
    }
    placeOrder()
    notify('Заказ оформлен! Спасибо за покупку 🎉')
  }

  if (cart.length === 0) {
    return (
      <div className="sait-ProductCart page">
        <Header />
        <div className="empty-state">
          <div className="empty-state__icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M5 8h14l-1.4 11.2a2 2 0 0 1-2 1.8H8.4a2 2 0 0 1-2-1.8L5 8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M8.5 8a3.5 3.5 0 0 1 7 0" stroke="currentColor" strokeWidth="1.7" />
            </svg>
          </div>
          <h2 className="empty-state__title">Корзина пуста</h2>
          <p className="empty-state__text">Загляните в каталог — там много интересного по выгодным ценам.</p>
          <Link className="empty-state__link" to="/">Перейти в каталог →</Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="sait-ProductCart page">
      <Header />

      <div className="sait-ProductCart__basic">
        <div className="sait-ProductCart__heading">
          <p className="sait-ProductCart__name">Корзина</p>
          <p className="sait-ProductCart__quantity">{cartCount} {cartCount === 1 ? 'товар' : 'товара'}</p>
        </div>

        <div className="sait-ProductCart__main">
          <div className="sait-ProductCart__products">
            {cart.map((item) => {
              const { product } = item
              const favorite = isFavorite(product.id)
              const lineTotalSale = product.sale * item.qty
              const lineTotalPrice = product.price * item.qty

              return (
                <div className="sait-ProductCart__product" key={product.id}>
                  <button
                    type="button"
                    className={`sait-ProductCart__button-tick${item.selected ? ' sait-ProductCart__button-tick--active' : ''}`}
                    onClick={() => toggleSelected(product.id)}
                    aria-pressed={item.selected}
                    aria-label="Выбрать товар"
                  >
                    {item.selected && <Tick className="sait-ProductCart__tick" />}
                  </button>

                  <Link to={`/product/${product.id}`} className="sait-ProductCart__class-photo">
                    <img className="sait-ProductCart__photo" src={product.image} alt={product.title} onError={handleImageError} />
                  </Link>

                  <div className="sait-ProductCart__specifications">
                    <button type="button" className="sait-ProductCart__shop" onClick={() => notify(`Страница продавца «${product.seller}» скоро будет доступна`)}>
                      {product.seller} <Arrowright className="sait-ProductCart__arrow" />
                    </button>
                    <Link to={`/product/${product.id}`} className="sait-ProductCart__title">
                      {product.title}
                    </Link>
                    <p className="sait-ProductCart__description">
                      {product.color !== '—' ? product.color : product.composition}
                    </p>
                    <div className="sait-ProductCart__buttons">
                      <button
                        type="button"
                        className={`sait-ProductCart__button-heart${favorite ? ' sait-ProductCart__button-heart--active' : ''}`}
                        onClick={() => toggleFavorite(product.id)}
                        aria-pressed={favorite}
                        aria-label="В избранное"
                      >
                        <Heart className="sait-ProductCart__heart" />
                      </button>
                      <button
                        type="button"
                        className="sait-ProductCart__button-trashcan"
                        onClick={() => removeFromCart(product.id)}
                        aria-label="Удалить товар"
                      >
                        <Trashcan className="sait-ProductCart__trashcan" />
                      </button>
                    </div>
                  </div>

                  <div className="sait-ProductCart__class-pricing">
                    <div className="sait-ProductCart__pricing">
                      <p className="sait-ProductCart__sale">{formatRub(product.sale)}</p>
                      <p className="sait-ProductCart__price">{formatRub(product.price)}</p>
                      <p className="sait-ProductCart__discount">-{product.discount}%</p>
                    </div>
                    <div className="sait-ProductCart__class-volume">
                      <button
                        type="button"
                        className="sait-ProductCart__button-minus"
                        onClick={() => changeQty(product.id, -1)}
                        aria-label="Уменьшить количество"
                      >
                        <Minus className="sait-ProductCart__minus" />
                      </button>
                      <p className="sait-ProductCart__volume">{item.qty}</p>
                      <button
                        type="button"
                        className="sait-ProductCart__button-plus"
                        onClick={() => changeQty(product.id, 1)}
                        aria-label="Увеличить количество"
                      >
                        <Plus className="sait-ProductCart__plus" />
                      </button>
                    </div>
                    <div className="sait-ProductCart__total_pricing">
                      <p className="sait-ProductCart__total_sale">= {formatRub(lineTotalSale)}</p>
                      <p className="sait-ProductCart__total_price">{formatRub(lineTotalPrice)}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="sait-ProductCart__order">
            <div className="sait-ProductCart__basket-pricing">
              <p className="sait-ProductCart__basket-sale">{formatRub(selectedSummary.sale)}</p>
              {selectedSummary.price > selectedSummary.sale && (
                <>
                  <p className="sait-ProductCart__basket-price">{formatRub(selectedSummary.price)}</p>
                  <p className="sait-ProductCart__basket-discount">-{selectedSummary.discount}%</p>
                </>
              )}
            </div>
            <p className="sait-ProductCart__basket-product">
              {selectedSummary.count} {selectedSummary.count === 1 ? 'товар' : 'товара'} выбрано
            </p>
            <p className="sait-ProductCart__basket-address">Адрес доставки: <br /> {deliveryAddress}</p>
            <p className="sait-ProductCart__basket-date">Дата доставки: <br /> {deliveryDate}</p>
            <button type="button" className="sait-ProductCart__button-buy" onClick={handleBuy}>
              Заказать
            </button>
          </div>
        </div>
      </div>

      {/* Похожие */}
      <div className="sait-ProductCart__similar">
        <button
          type="button"
          className="sait-ProductCart__similar-text-icon"
          onClick={() => setShowSimilar((v) => !v)}
          aria-expanded={showSimilar}
        >
          <h2 className="sait-ProductCart__text-similar">Похожие товары</h2>
          <Arrowbottom className={`sait-ProductCart__similar-icon${showSimilar ? ' sait-ProductCart__similar-icon--open' : ''}`} />
        </button>

        {showSimilar && (
          <div className="sait-ProductCart__catalog">
            <div className="sait-ProductCart__sector">
              {similar.map((p) => (
                <Card key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}

export default Shopping_cart
