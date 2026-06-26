import { Link } from 'react-router-dom'
import '../src/UI/About_us.scss'
import Header from '../src/jsx/Header'
import Footer from '../src/jsx/Footer'
import { useCart } from '../src/context/CartContext.jsx'

function About_us() {
  const { notify } = useCart()

  function openSocial(name) {
    notify(`Сообщество Tovario в ${name} скоро откроется`)
  }

  return (
    <div className="sait-AboutUs page">
      <Header />
      <div className="sait-AboutUs__hero">
        <h1 className="sait-AboutUs__heading">О компании Tovario</h1>
        <p className="sait-AboutUs__lead">
          Маркетплейс, который делает покупки простыми, быстрыми и приятными.
        </p>
      </div>

      <div className="sait-AboutUs__whole-text">
        <p className="sait-AboutUs__text">
          Tovario — это современная онлайн-платформа, предлагающая качественные товары по доступным ценам. Мы стремимся сделать процесс покупок максимально удобным и приятным для наших клиентов.
        </p>
        <p className="sait-AboutUs__text">
          Наша миссия — доставлять товары, которые делают жизнь наших клиентов проще и комфортнее.
        </p>

        <div className="sait-AboutUs__text">
          Наши ценности:
          <ul className="sait-AboutUs__list">
            <li>Качество и надёжность</li>
            <li>Забота о клиентах</li>
            <li>Прозрачность и честность</li>
            <li>Экологичность и ответственность</li>
          </ul>
        </div>

        <div className="sait-AboutUs__text">
          История компании:<br />
          Компания Tovario была основана в 2025 году с целью улучшить опыт онлайн-шопинга. С тех пор мы обслужили более 1 миллиона довольных клиентов.
        </div>

        <div className="sait-AboutUs__text">
          Контактная информация:
          <ul className="sait-AboutUs__list">
            <li>Email: support@tovario.com</li>
            <li>Телефон: +7 (495) 123-45-67</li>
            <li>Адрес: г. Москва, ул. Примерная, д. 10</li>
          </ul>
        </div>

        <div className="sait-AboutUs__text">
          Следите за нами в соцсетях:
          <ul className="sait-AboutUs__list">
            <li>VK — <button className="sait-AboutUs__links" onClick={() => openSocial('VK')}>vk.com</button></li>
            <li>X (Twitter) — <button className="sait-AboutUs__links" onClick={() => openSocial('X')}>x.com</button></li>
            <li>Telegram — <button className="sait-AboutUs__links" onClick={() => openSocial('Telegram')}>tg.ru</button></li>
            <li>YouTube — <button className="sait-AboutUs__links" onClick={() => openSocial('YouTube')}>youtube.com</button></li>
          </ul>
        </div>
      </div>

      <Link className="sait-AboutUs__back" to="/">Вернуться на главную</Link>

      <Footer />
    </div>
  )
}

export default About_us
