import { useCart } from '../context/CartContext'

function Toast() {
  const { toast } = useCart()
  if (!toast) return null
  return <div className="toast" role="status">{toast}</div>
}

export default Toast
