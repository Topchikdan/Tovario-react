import { Routes, Route } from 'react-router-dom'
import Main_page from '../pages/Main_page.jsx'
import About_us from '../pages/About_us.jsx'
import Error_404 from '../pages/Error_404.jsx'
import Product_card from '../pages/Product_card.jsx'
import Shopping_cart from '../pages/Shopping_cart.jsx'
import Favorites from '../pages/Favorites.jsx'
import Orders from '../pages/Orders.jsx'
import Profile from '../pages/Profile.jsx'
import Toast from './jsx/Toast.jsx'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Main_page />} />
        <Route path="/about" element={<About_us />} />
        <Route path="/cart" element={<Shopping_cart />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/product/:id" element={<Product_card />} />
        <Route path="*" element={<Error_404 />} />
      </Routes>
      <Toast />
    </>
  )
}

export default App
