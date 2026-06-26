import { Link } from 'react-router-dom'
import '../src/UI/Favorites.scss'
import Header from '../src/jsx/Header.jsx'
import Footer from '../src/jsx/Footer.jsx'
import Card from '../src/jsx/Card.jsx'
import { useCart } from '../src/context/CartContext.jsx'
import { PRODUCTS } from '../src/data/products.js'

function Favorites() {
  const { favorites } = useCart()
  const items = PRODUCTS.filter((p) => favorites.includes(p.id))

  return (
    <div className="sait-Favorites page">
      <Header />

      {items.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 20s-7.5-4.6-9.7-9.1C0.9 7.6 2.2 4.5 5.3 3.8c2-0.5 3.8 0.4 5 2 1.2-1.6 3-2.5 5-2 3.1 0.7 4.4 3.8 3 7.1C19.5 15.4 12 20 12 20Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h2 className="empty-state__title">В избранном пока пусто</h2>
          <p className="empty-state__text">Нажимайте на сердечко на карточке товара, чтобы сохранить его здесь.</p>
          <Link className="empty-state__link" to="/">Перейти в каталог →</Link>
        </div>
      ) : (
        <>
          <div className="sait-Favorites__heading">
            <h1 className="sait-Favorites__title">Избранное</h1>
            <p className="sait-Favorites__count">{items.length} {items.length === 1 ? 'товар' : 'товара'}</p>
          </div>
          <div className="sait-Favorites__grid">
            {items.map((p) => (
              <Card key={p.id} product={p} />
            ))}
          </div>
        </>
      )}

      <Footer />
    </div>
  )
}

export default Favorites
