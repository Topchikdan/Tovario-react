import { Link } from 'react-router-dom'
import '../src/UI/Error_404.scss'
import Header from '../src/jsx/Header.jsx'
import Footer from '../src/jsx/Footer.jsx'

function Error_404() {
  return (
    <div className="sait-Error404 page">
      <Header />
      <div className="sait-Error404__container">
        <p className="sait-Error404__text">
          Похоже, вы заблудились в интернете. Эта страница исчезла или просто никогда не существовала.
        </p>
        <Link className="sait-Error404__back" to="/">На главную</Link>
      </div>
      <Footer />
    </div>
  )
}

export default Error_404
