import { ChevronDown, ChevronRight, Truck, Store, Star as LucideStar } from 'lucide-react'

export function Arrowbottom(props) {
  return <ChevronDown size={18} strokeWidth={2} {...props} />
}

export function Arrowright(props) {
  return <ChevronRight size={14} strokeWidth={2.2} {...props} />
}

export function ArrowrightGrey(props) {
  return <ChevronRight size={14} strokeWidth={2.2} {...props} />
}

export function Arrowbutton(props) {
  return <ChevronDown size={15} strokeWidth={2.2} {...props} />
}

export function Delivery(props) {
  return <Truck size={20} strokeWidth={1.8} {...props} />
}

export function Home(props) {
  return <Store size={20} strokeWidth={1.8} {...props} />
}

export function Star(props) {
  return <LucideStar size={16} strokeWidth={1.6} fill="currentColor" {...props} />
}
