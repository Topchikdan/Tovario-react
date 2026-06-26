import { Link } from 'react-router-dom'
import { Star, MessageSquare } from 'lucide-react'
import { Heart } from '../assets/Icons/Icons'
import { useCart } from '../context/CartContext'
import { PRODUCTS } from '../data/products'
import { handleImageError } from '../utils/imageFallback'

// Card работает и без пропсов (берёт первый товар из каталога, как в исходном
// макете), и с явно переданным товаром — так его удобно использовать в сетках.
function Card({ product }) {
  const data = product || PRODUCTS[0]
  const { cart, addToCart, changeQty, removeFromCart, toggleFavorite, isFavorite } = useCart()
  const favorite = isFavorite(data.id)
  const inCart = cart.find((item) => item.id === data.id)
  const isBestseller = data.rating >= 4.8 && data.reviews >= 3000

  function stop(event) {
    event.preventDefault()
  }

  function handleAdd(event) {
    stop(event)
    addToCart(data.id)
  }

  function handleIncrease(event) {
    stop(event)
    changeQty(data.id, 1)
  }

  function handleDecrease(event) {
    stop(event)
    if (inCart.qty <= 1) {
      removeFromCart(data.id)
    } else {
      changeQty(data.id, -1)
    }
  }

  function handleFavorite(event) {
    stop(event)
    toggleFavorite(data.id)
  }

  return (
    <Link to={`/product/${data.id}`} className="cart">
      <div className="cart__photo-wrap">
        <img
          className="cart__photo"
          src={data.image}
          alt={data.title}
          loading="lazy"
          onError={handleImageError}
        />
        {isBestseller && <span className="cart__ribbon">Хит продаж</span>}
        <button
          type="button"
          className={`cart__favorite${favorite ? ' cart__favorite--active' : ''}`}
          onClick={handleFavorite}
          aria-pressed={favorite}
          aria-label={favorite ? 'Убрать из избранного' : 'В избранное'}
        >
          <Heart />
        </button>
      </div>

      <div className="cart__prises">
        <p className="cart__sale">{data.sale.toLocaleString('ru-RU')} ₽</p>
        <p className="cart__price">{data.price.toLocaleString('ru-RU')} ₽</p>
        <p className="cart__discount">-{data.discount}%</p>
      </div>
      <p className="cart__seller">{data.seller}</p>
      <p className="cart__title">{data.title}</p>

      <div className="cart__review">
        <Star className="cart__star" size={14} fill="#F5B400" color="#F5B400" />
        <p className="cart__rating">{data.rating}</p>
        <MessageSquare className="cart__review-icon" size={12} strokeWidth={1.8} color="#A2A2A2" />
        <p className="cart__review-text">{data.reviews.toLocaleString('ru-RU')} отзыва</p>
      </div>

      {inCart ? (
        <div className="cart__stepper">
          <button type="button" className="cart__stepper-btn" onClick={handleDecrease} aria-label="Уменьшить количество">
            −
          </button>
          <span className="cart__stepper-qty">{inCart.qty} в корзине</span>
          <button type="button" className="cart__stepper-btn" onClick={handleIncrease} aria-label="Увеличить количество">
            +
          </button>
        </div>
      ) : (
        <button type="button" className="cart__button" onClick={handleAdd}>
          В корзину
        </button>
      )}
    </Link>
  )
}

export default Card
