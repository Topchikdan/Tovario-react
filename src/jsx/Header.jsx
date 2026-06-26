import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { Basket, Favourites, Orders, Profile } from '../assets/Icons/Icons'
import { useCart } from '../context/CartContext'

function Header() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const { cartCount, favorites, orders, user } = useCart()

  // Держим поле поиска синхронизированным с адресной строкой: если параметр
  // ?q= меняется снаружи (кнопка «Очистить», переход по ссылке, кнопки
  // браузера «вперёд/назад»), input должен отражать актуальное значение.
  useEffect(() => {
    setQuery(searchParams.get('q') || '')
  }, [searchParams])

  function submitSearch(value) {
    const trimmed = value.trim()
    navigate({
      pathname: '/',
      search: trimmed ? `?q=${encodeURIComponent(trimmed)}` : '',
    })
  }

  function handleSearch(event) {
    event.preventDefault()
    submitSearch(query)
  }

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__brand" aria-label="Tovario — на главную">
          <img className="header__logo" src="/assets/brand/logo-mark.svg" alt="" />
          <h1 className="header__title">Tovario</h1>
        </Link>

        <form className="header__search-wrap" onSubmit={handleSearch} role="search">
          <input
            className="header__search"
            placeholder="Найти на Tovario"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Поиск товаров"
          />
          <button type="submit" className="header__search-submit" aria-label="Искать">
            <Search size={18} strokeWidth={2.2} />
          </button>
        </form>

        <div className="header__icons">
          <Link to="/orders" className="header__icon">
            <span className="header__icon-badge-wrap">
              <Orders />
              {orders.length > 0 && <span className="header__badge">{orders.length}</span>}
            </span>
            <span>Заказы</span>
          </Link>

          <Link to="/favorites" className="header__icon">
            <span className="header__icon-badge-wrap">
              <Favourites />
              {favorites.length > 0 && <span className="header__badge">{favorites.length}</span>}
            </span>
            <span>Избранное</span>
          </Link>

          <Link to="/profile" className="header__icon">
            <Profile />
            <span>{user ? user.name.split(' ')[0] : 'Войти'}</span>
          </Link>

          <Link to="/cart" className="header__icon">
            <span className="header__icon-badge-wrap">
              <Basket />
              {cartCount > 0 && <span className="header__badge">{cartCount}</span>}
            </span>
            <span>Корзина</span>
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header
