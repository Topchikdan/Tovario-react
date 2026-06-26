import {
  ChevronDown,
  ChevronRight,
  Heart as LucideHeart,
  Trash2,
  Check,
  Minus as LucideMinus,
  Plus as LucidePlus,
} from 'lucide-react'

export function Arrowbottom(props) {
  return <ChevronDown size={18} strokeWidth={2} {...props} />
}

export function Arrowright(props) {
  return <ChevronRight size={14} strokeWidth={2.2} {...props} />
}

export function Heart(props) {
  return <LucideHeart size={16} strokeWidth={1.8} {...props} />
}

export function Trashcan(props) {
  return <Trash2 size={16} strokeWidth={1.8} {...props} />
}

export function Tick(props) {
  return <Check size={14} strokeWidth={2.6} {...props} />
}

export function Minus(props) {
  return <LucideMinus size={13} strokeWidth={2.4} {...props} />
}

export function Plus(props) {
  return <LucidePlus size={13} strokeWidth={2.4} {...props} />
}
