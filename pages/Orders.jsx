import { Link } from 'react-router-dom'
import '../src/UI/Orders.scss'
import Header from '../src/jsx/Header.jsx'
import Footer from '../src/jsx/Footer.jsx'
import { useCart } from '../src/context/CartContext.jsx'
import { handleImageError } from '../src/utils/imageFallback.js'

function formatRub(value) {
  return `${Math.round(value).toLocaleString('ru-RU')} ₽`
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
}

function Orders() {
  const { orders } = useCart()

  return (
    <div className="sait-Orders page">
      <Header />

      {orders.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </div>
          <h2 className="empty-state__title">У вас пока нет заказов</h2>
          <p className="empty-state__text">
            Оформите заказ из корзины — он сразу появится здесь, с составом и суммой.
          </p>
          <Link className="empty-state__link" to="/">Перейти в каталог →</Link>
        </div>
      ) : (
        <>
          <div className="sait-Orders__heading">
            <h1 className="sait-Orders__title">Заказы</h1>
            <p className="sait-Orders__count">{orders.length} {orders.length === 1 ? 'заказ' : 'заказа'}</p>
          </div>

          <div className="sait-Orders__list">
            {orders.map((order) => (
              <div className="sait-Orders__order" key={order.id}>
                <div className="sait-Orders__order-header">
                  <p className="sait-Orders__order-id">Заказ от {formatDate(order.date)}</p>
                  <span className="sait-Orders__order-status">Оформлен</span>
                </div>

                <div className="sait-Orders__order-items">
                  {order.items.map((item) => (
                    <div className="sait-Orders__order-item" key={item.id}>
                      <img
                        className="sait-Orders__order-photo"
                        src={item.image}
                        alt={item.title}
                        onError={handleImageError}
                      />
                      <p className="sait-Orders__order-item-title">{item.title}</p>
                      <p className="sait-Orders__order-item-qty">× {item.qty}</p>
                      <p className="sait-Orders__order-item-sum">{formatRub(item.sale * item.qty)}</p>
                    </div>
                  ))}
                </div>

                <div className="sait-Orders__order-footer">
                  <p className="sait-Orders__order-total-label">Итого:</p>
                  <p className="sait-Orders__order-total">{formatRub(order.total)}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <Footer />
    </div>
  )
}

export default Orders
