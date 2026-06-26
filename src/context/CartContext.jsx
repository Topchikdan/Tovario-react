import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { PRODUCTS } from '../data/products'
import { loadState, saveState } from '../utils/storage'

const CartContext = createContext(null)

const DELIVERY_ADDRESS = 'Ул. Планерная, д. 10'
const DELIVERY_DATE = '23 марта 2026 года'

const DEFAULT_CART = [
  { id: 'cardholder-120', qty: 3, selected: true },
  { id: 'wireless-headphones', qty: 1, selected: true },
  { id: 'yoga-mat', qty: 2, selected: false },
]
const DEFAULT_FAVORITES = ['city-backpack']
const DEFAULT_NOTIFICATIONS = { email: true, sms: false, push: true, promo: false }

export function CartProvider({ children }) {
  // Корзина, избранное, заказы и профиль читаются из localStorage при
  // старте — и сохраняются туда при каждом изменении, поэтому всё
  // переживает перезагрузку страницы.
  const [cart, setCart] = useState(() => loadState('cart', DEFAULT_CART))
  const [favorites, setFavorites] = useState(() => loadState('favorites', DEFAULT_FAVORITES))
  const [orders, setOrders] = useState(() => loadState('orders', []))
  const [user, setUser] = useState(() => loadState('user', null))
  const [addresses, setAddresses] = useState(() => loadState('addresses', []))
  const [paymentMethods, setPaymentMethods] = useState(() => loadState('paymentMethods', []))
  const [notificationSettings, setNotificationSettings] = useState(() =>
    loadState('notificationSettings', DEFAULT_NOTIFICATIONS)
  )
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => saveState('cart', cart), [cart])
  useEffect(() => saveState('favorites', favorites), [favorites])
  useEffect(() => saveState('orders', orders), [orders])
  useEffect(() => saveState('user', user), [user])
  useEffect(() => saveState('addresses', addresses), [addresses])
  useEffect(() => saveState('paymentMethods', paymentMethods), [paymentMethods])
  useEffect(() => saveState('notificationSettings', notificationSettings), [notificationSettings])

  const notify = useCallback((message) => {
    setToast(message)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2400)
  }, [])

  const login = useCallback((profile) => {
    setUser(profile)
    notify(`Добро пожаловать, ${profile.name}!`)
  }, [notify])

  const logout = useCallback(() => {
    setUser(null)
    notify('Вы вышли из профиля')
  }, [notify])

  const updateProfile = useCallback((patch) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev))
    notify('Данные профиля обновлены')
  }, [notify])

  const addAddress = useCallback((address) => {
    setAddresses((prev) => [...prev, { id: `addr-${Date.now()}`, ...address }])
    notify('Адрес сохранён')
  }, [notify])

  const removeAddress = useCallback((id) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id))
    notify('Адрес удалён')
  }, [notify])

  const addPaymentMethod = useCallback((method) => {
    setPaymentMethods((prev) => [...prev, { id: `pm-${Date.now()}`, ...method }])
    notify('Способ оплаты добавлен')
  }, [notify])

  const removePaymentMethod = useCallback((id) => {
    setPaymentMethods((prev) => prev.filter((m) => m.id !== id))
    notify('Способ оплаты удалён')
  }, [notify])

  const updateNotificationSettings = useCallback((patch) => {
    setNotificationSettings((prev) => ({ ...prev, ...patch }))
  }, [])

  const addToCart = useCallback((id, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id)
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, qty: item.qty + qty } : item
        )
      }
      return [...prev, { id, qty, selected: true }]
    })
    const product = PRODUCTS.find((p) => p.id === id)
    notify(`«${product ? product.title.slice(0, 28) + (product.title.length > 28 ? '…' : '') : 'Товар'}» добавлен в корзину`)
  }, [notify])

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const changeQty = useCallback((id, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    )
  }, [])

  const toggleSelected = useCallback((id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    )
  }, [])

  const placeOrder = useCallback(() => {
    setCart((prev) => {
      const selectedItems = prev.filter((item) => item.selected)
      if (selectedItems.length === 0) return prev

      const orderItems = selectedItems.map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.id)
        return {
          id: item.id,
          qty: item.qty,
          title: product?.title ?? 'Товар',
          image: product?.image,
          sale: product?.sale ?? 0,
        }
      })
      const total = orderItems.reduce((sum, item) => sum + item.sale * item.qty, 0)

      setOrders((prevOrders) => [
        {
          id: `order-${Date.now()}`,
          date: new Date().toISOString(),
          items: orderItems,
          total,
        },
        ...prevOrders,
      ])

      return prev.filter((item) => !item.selected)
    })
  }, [])

  const toggleFavorite = useCallback((id) => {
    setFavorites((prev) => {
      const isFav = prev.includes(id)
      notify(isFav ? 'Удалено из избранного' : 'Добавлено в избранное')
      return isFav ? prev.filter((f) => f !== id) : [...prev, id]
    })
  }, [notify])

  const isFavorite = useCallback((id) => favorites.includes(id), [favorites])

  const cartDetails = useMemo(
    () =>
      cart
        .map((item) => {
          const product = PRODUCTS.find((p) => p.id === item.id)
          return product ? { ...item, product } : null
        })
        .filter(Boolean),
    [cart]
  )

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart])

  const selectedSummary = useMemo(() => {
    const selected = cartDetails.filter((item) => item.selected)
    const sale = selected.reduce((sum, item) => sum + item.product.sale * item.qty, 0)
    const price = selected.reduce((sum, item) => sum + item.product.price * item.qty, 0)
    const count = selected.reduce((sum, item) => sum + item.qty, 0)
    const discount = price > 0 ? Math.round(((price - sale) / price) * 100) : 0
    return { sale, price, count, discount }
  }, [cartDetails])

  const value = useMemo(
    () => ({
      cart: cartDetails,
      cartCount,
      favorites,
      orders,
      user,
      addresses,
      paymentMethods,
      notificationSettings,
      toast,
      notify,
      login,
      logout,
      updateProfile,
      addAddress,
      removeAddress,
      addPaymentMethod,
      removePaymentMethod,
      updateNotificationSettings,
      addToCart,
      removeFromCart,
      changeQty,
      toggleSelected,
      placeOrder,
      toggleFavorite,
      isFavorite,
      selectedSummary,
      deliveryAddress: DELIVERY_ADDRESS,
      deliveryDate: DELIVERY_DATE,
    }),
    [
      cartDetails, cartCount, favorites, orders, user, addresses, paymentMethods,
      notificationSettings, toast, notify,
      login, logout, updateProfile, addAddress, removeAddress,
      addPaymentMethod, removePaymentMethod, updateNotificationSettings,
      addToCart, removeFromCart, changeQty, toggleSelected, placeOrder,
      toggleFavorite, isFavorite, selectedSummary,
    ]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart должен использоваться внутри <CartProvider>')
  return ctx
}
