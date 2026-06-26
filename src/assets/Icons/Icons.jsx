// Общие иконки для Header, Footer и Card.
// Используем настоящие иконки из открытых библиотек вместо самодельных SVG:
// lucide-react — для интерфейсных иконок, @icons-pack/react-simple-icons —
// для логотипов соцсетей (lucide с версии 1.0 убрал брендовые иконки и сам
// рекомендует Simple Icons для них).
import {
  ShoppingCart,
  Heart as LucideHeart,
  Package,
  User,
  X as LucideX,
} from 'lucide-react'
import { SiVk, SiX, SiTelegram, SiYoutube } from '@icons-pack/react-simple-icons'

export function Basket(props) {
  return <ShoppingCart size={22} strokeWidth={1.8} {...props} />
}

export function Favourites(props) {
  return <LucideHeart size={22} strokeWidth={1.8} {...props} />
}

export function Orders(props) {
  return <Package size={22} strokeWidth={1.8} {...props} />
}

export function Profile(props) {
  return <User size={22} strokeWidth={1.8} {...props} />
}

export function Heart(props) {
  return <LucideHeart size={18} strokeWidth={1.8} {...props} />
}

export function Close(props) {
  return <LucideX size={16} strokeWidth={2} {...props} />
}

export function VK(props) {
  return <SiVk size={20} color="currentColor" {...props} />
}

export function X(props) {
  return <SiX size={18} color="currentColor" {...props} />
}

export function TG(props) {
  return <SiTelegram size={20} color="currentColor" {...props} />
}

export function Youtube(props) {
  return <SiYoutube size={21} color="currentColor" {...props} />
}
