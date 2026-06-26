import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, ArrowLeft, Trash2 } from 'lucide-react'
import '../src/UI/Profile.scss'
import Header from '../src/jsx/Header.jsx'
import Footer from '../src/jsx/Footer.jsx'
import Modal from '../src/jsx/Modal.jsx'
import { useCart } from '../src/context/CartContext.jsx'

function LoginForm({ onSubmit, onBack }) {
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (mode === 'register' && !name.trim()) {
      setError('Укажите имя')
      return
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Укажите корректный email')
      return
    }
    if (password.length < 4) {
      setError('Пароль должен быть не короче 4 символов')
      return
    }
    setError('')
    onSubmit({
      name: mode === 'register' ? name.trim() : email.split('@')[0],
      email: email.trim(),
    })
  }

  return (
    <div className="sait-Profile__auth">
      <button type="button" className="sait-Profile__auth-back" onClick={onBack}>
        <ArrowLeft size={16} /> Назад
      </button>

      <div className="sait-Profile__auth-tabs">
        <button
          type="button"
          className={`sait-Profile__auth-tab${mode === 'login' ? ' sait-Profile__auth-tab--active' : ''}`}
          onClick={() => setMode('login')}
        >
          Вход
        </button>
        <button
          type="button"
          className={`sait-Profile__auth-tab${mode === 'register' ? ' sait-Profile__auth-tab--active' : ''}`}
          onClick={() => setMode('register')}
        >
          Регистрация
        </button>
      </div>

      <form className="sait-Profile__auth-form" onSubmit={handleSubmit}>
        {mode === 'register' && (
          <label className="sait-Profile__field">
            <span>Имя</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Как вас называть" type="text" />
          </label>
        )}

        <label className="sait-Profile__field">
          <span>Email</span>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" type="email" />
        </label>

        <label className="sait-Profile__field">
          <span>Пароль</span>
          <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••" type="password" />
        </label>

        {error && <p className="sait-Profile__auth-error">{error}</p>}

        <button type="submit" className="sait-Profile__auth-submit">
          {mode === 'login' ? 'Войти' : 'Создать аккаунт'}
        </button>

        <p className="sait-Profile__auth-hint">
          Это демо-проект: данные сохраняются только в этом браузере, без сервера.
        </p>
      </form>
    </div>
  )
}

function PersonalDataModal({ onClose }) {
  const { user, login, updateProfile } = useCart()
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [phone, setPhone] = useState(user?.phone ?? '')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!name.trim() || !email.trim()) {
      setError('Заполните имя и email')
      return
    }
    setError('')
    const patch = { name: name.trim(), email: email.trim(), phone: phone.trim() }
    if (user) {
      updateProfile(patch)
    } else {
      login(patch)
    }
    onClose()
  }

  return (
    <Modal title="Личные данные" onClose={onClose}>
      <form className="settings-form" onSubmit={handleSubmit}>
        <label className="sait-Profile__field">
          <span>Имя</span>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ваше имя" type="text" />
        </label>
        <label className="sait-Profile__field">
          <span>Email</span>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" type="email" />
        </label>
        <label className="sait-Profile__field">
          <span>Телефон</span>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+7 (___) ___-__-__" type="tel" />
        </label>
        {error && <p className="sait-Profile__auth-error">{error}</p>}
        <button type="submit" className="settings-form__submit">Сохранить</button>
      </form>
    </Modal>
  )
}

function AddressesModal({ onClose }) {
  const { addresses, addAddress, removeAddress } = useCart()
  const [label, setLabel] = useState('')
  const [address, setAddress] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!address.trim()) return
    addAddress({ label: label.trim() || 'Адрес', address: address.trim() })
    setLabel('')
    setAddress('')
  }

  return (
    <Modal title="Адреса доставки" onClose={onClose}>
      {addresses.length > 0 && (
        <ul className="settings-list">
          {addresses.map((a) => (
            <li key={a.id} className="settings-list__item">
              <div>
                <p className="settings-list__label">{a.label}</p>
                <p className="settings-list__detail">{a.address}</p>
              </div>
              <button type="button" className="settings-list__remove" onClick={() => removeAddress(a.id)} aria-label="Удалить адрес">
                <Trash2 size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <form className="settings-form" onSubmit={handleSubmit}>
        <label className="sait-Profile__field">
          <span>Название</span>
          <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Дом, работа..." type="text" />
        </label>
        <label className="sait-Profile__field">
          <span>Адрес</span>
          <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Город, улица, дом, квартира" type="text" />
        </label>
        <button type="submit" className="settings-form__submit">Добавить адрес</button>
      </form>
    </Modal>
  )
}

function detectCardBrand(number) {
  if (number.startsWith('4')) return 'Visa'
  if (number.startsWith('5')) return 'Mastercard'
  if (number.startsWith('2')) return 'МИР'
  return 'Карта'
}

function PaymentModal({ onClose }) {
  const { paymentMethods, addPaymentMethod, removePaymentMethod } = useCart()
  const [holder, setHolder] = useState('')
  const [number, setNumber] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const digits = number.replace(/\D/g, '')
    if (digits.length !== 16) {
      setError('Номер карты должен содержать 16 цифр')
      return
    }
    if (!holder.trim()) {
      setError('Укажите имя держателя карты')
      return
    }
    setError('')
    addPaymentMethod({ brand: detectCardBrand(digits), last4: digits.slice(-4), holder: holder.trim() })
    setHolder('')
    setNumber('')
  }

  return (
    <Modal title="Способы оплаты" onClose={onClose}>
      {paymentMethods.length > 0 && (
        <ul className="settings-list">
          {paymentMethods.map((m) => (
            <li key={m.id} className="settings-list__item">
              <div>
                <p className="settings-list__label">{m.brand} •••• {m.last4}</p>
                <p className="settings-list__detail">{m.holder}</p>
              </div>
              <button type="button" className="settings-list__remove" onClick={() => removePaymentMethod(m.id)} aria-label="Удалить карту">
                <Trash2 size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <form className="settings-form" onSubmit={handleSubmit}>
        <label className="sait-Profile__field">
          <span>Номер карты</span>
          <input
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            placeholder="0000 0000 0000 0000"
            type="text"
            inputMode="numeric"
            maxLength={19}
          />
        </label>
        <label className="sait-Profile__field">
          <span>Имя держателя</span>
          <input value={holder} onChange={(e) => setHolder(e.target.value)} placeholder="IVAN IVANOV" type="text" />
        </label>
        {error && <p className="sait-Profile__auth-error">{error}</p>}
        <p className="sait-Profile__auth-hint">Это демо: данные карты не отправляются никуда и не проходят настоящую оплату.</p>
        <button type="submit" className="settings-form__submit">Добавить карту</button>
      </form>
    </Modal>
  )
}

function NotificationsModal({ onClose }) {
  const { notificationSettings, updateNotificationSettings } = useCart()

  const rows = [
    { key: 'email', label: 'Email-уведомления', hint: 'Подтверждение заказа, статус доставки' },
    { key: 'sms', label: 'SMS-уведомления', hint: 'Короткие сообщения о статусе заказа' },
    { key: 'push', label: 'Push-уведомления', hint: 'Уведомления в браузере' },
    { key: 'promo', label: 'Промо-рассылка', hint: 'Скидки и подборки товаров' },
  ]

  return (
    <Modal title="Уведомления" onClose={onClose}>
      <div className="settings-toggles">
        {rows.map((row) => (
          <label className="settings-toggle" key={row.key}>
            <div>
              <p className="settings-toggle__label">{row.label}</p>
              <p className="settings-toggle__hint">{row.hint}</p>
            </div>
            <input
              type="checkbox"
              className="settings-toggle__input"
              checked={notificationSettings[row.key]}
              onChange={(e) => updateNotificationSettings({ [row.key]: e.target.checked })}
            />
            <span className="settings-toggle__switch" aria-hidden="true" />
          </label>
        ))}
      </div>
    </Modal>
  )
}

function Profile() {
  const { cartCount, favorites, orders, user, login, logout, updateProfile } = useCart()
  const [showAuth, setShowAuth] = useState(false)
  const [editing, setEditing] = useState(false)
  const [draftName, setDraftName] = useState('')
  const [activeModal, setActiveModal] = useState(null) // 'personal' | 'addresses' | 'payment' | 'notifications'

  function startEdit() {
    setDraftName(user.name)
    setEditing(true)
  }

  function saveEdit(event) {
    event.preventDefault()
    if (draftName.trim()) {
      updateProfile({ name: draftName.trim() })
    }
    setEditing(false)
  }

  function handleLogin(profile) {
    login(profile)
    setShowAuth(false)
  }

  return (
    <div className="sait-Profile page">
      <Header />

      <div className="sait-Profile__inner">
        {showAuth && !user ? (
          <LoginForm onSubmit={handleLogin} onBack={() => setShowAuth(false)} />
        ) : (
          <div className="sait-Profile__card">
            <div className="sait-Profile__avatar">
              {user ? user.name.charAt(0).toUpperCase() : 'Г'}
            </div>

            {user && editing ? (
              <form className="sait-Profile__edit-form" onSubmit={saveEdit}>
                <input
                  className="sait-Profile__edit-input"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  autoFocus
                />
                <button type="submit" className="sait-Profile__edit-save">Сохранить</button>
              </form>
            ) : (
              <div>
                <p className="sait-Profile__name">{user ? user.name : 'Гость Tovario'}</p>
                <p className="sait-Profile__email">
                  {user ? user.email : 'Войдите, чтобы сохранять заказы и избранное между устройствами'}
                </p>
              </div>
            )}

            <div className="sait-Profile__card-actions">
              {user ? (
                <>
                  {!editing && (
                    <button className="sait-Profile__edit-btn" onClick={startEdit}>Изменить имя</button>
                  )}
                  <button className="sait-Profile__logout-btn" onClick={logout}>Выйти</button>
                </>
              ) : (
                <button className="sait-Profile__login-btn" onClick={() => setShowAuth(true)}>
                  Войти / Зарегистрироваться
                </button>
              )}
            </div>
          </div>
        )}

        <div className="sait-Profile__stats">
          <Link className="sait-Profile__stat" to="/orders">
            <span className="sait-Profile__stat-value">{orders.length}</span>
            <span className="sait-Profile__stat-label">Заказы</span>
          </Link>
          <Link className="sait-Profile__stat" to="/favorites">
            <span className="sait-Profile__stat-value">{favorites.length}</span>
            <span className="sait-Profile__stat-label">Избранное</span>
          </Link>
          <Link className="sait-Profile__stat" to="/cart">
            <span className="sait-Profile__stat-value">{cartCount}</span>
            <span className="sait-Profile__stat-label">В корзине</span>
          </Link>
        </div>

        <h2 className="sait-Profile__section-title">Настройки</h2>
        <div className="sait-Profile__list">
          <button className="sait-Profile__list-item" onClick={() => setActiveModal('personal')}>
            Личные данные
            <ChevronRight className="sait-Profile__list-item-arrow" size={18} />
          </button>
          <button className="sait-Profile__list-item" onClick={() => setActiveModal('addresses')}>
            Адреса доставки
            <ChevronRight className="sait-Profile__list-item-arrow" size={18} />
          </button>
          <button className="sait-Profile__list-item" onClick={() => setActiveModal('payment')}>
            Способы оплаты
            <ChevronRight className="sait-Profile__list-item-arrow" size={18} />
          </button>
          <button className="sait-Profile__list-item" onClick={() => setActiveModal('notifications')}>
            Уведомления
            <ChevronRight className="sait-Profile__list-item-arrow" size={18} />
          </button>
        </div>
      </div>

      <Footer />

      {activeModal === 'personal' && <PersonalDataModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'addresses' && <AddressesModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'payment' && <PaymentModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'notifications' && <NotificationsModal onClose={() => setActiveModal(null)} />}
    </div>
  )
}

export default Profile
