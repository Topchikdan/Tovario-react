import { useState } from 'react'
import { Link } from 'react-router-dom'
import { TG, VK, X, Youtube } from '../assets/Icons/Icons'
import Modal from './Modal'
import { useCart } from '../context/CartContext'

const INFO_CONTENT = {
  privacy: {
    title: 'Политика конфиденциальности',
    body: (
      <>
        <p>
          Tovario обрабатывает только те данные, которые нужны для оформления
          заказа: имя, телефон, адрес доставки и история покупок.
        </p>
        <p>
          Мы не передаём ваши данные третьим лицам, кроме служб доставки —
          и только в объёме, необходимом для выполнения заказа.
        </p>
        <p>Вы можете запросить удаление своих данных в любой момент через поддержку.</p>
      </>
    ),
  },
  terms: {
    title: 'Правила и условия',
    body: (
      <>
        <p>Оформляя заказ на Tovario, вы соглашаетесь с условиями покупки и доставки.</p>
        <ul>
          <li>Возврат товара возможен в течение 14 дней с момента получения</li>
          <li>Гарантия на товары — согласно гарантии производителя</li>
          <li>Оплата — картой онлайн или при получении</li>
        </ul>
      </>
    ),
  },
  cookies: {
    title: 'Политика cookies',
    body: (
      <>
        <p>
          Мы используем cookies, чтобы сайт работал быстрее и запоминал ваши
          предпочтения — например, содержимое корзины между визитами.
        </p>
        <p>Вы можете отключить cookies в настройках браузера — часть функций сайта при этом может работать хуже.</p>
      </>
    ),
  },
  delivery: {
    title: 'Доставка',
    body: (
      <>
        <p>Доставляем по всей России — собственной службой и через партнёров.</p>
        <ul>
          <li>По Москве — 1–2 дня, бесплатно от 999 ₽</li>
          <li>По России — 3–7 дней, стоимость рассчитывается при оформлении</li>
          <li>Самовывоз со склада Tovario — в день заказа</li>
        </ul>
      </>
    ),
  },
  contacts: {
    title: 'Контакты',
    body: (
      <>
        <p>Email: support@tovario.com</p>
        <p>Телефон: +7 (495) 123-45-67 (ежедневно, 9:00–21:00)</p>
        <p>Адрес: г. Москва, ул. Примерная, д. 10</p>
      </>
    ),
  },
}

function Footer() {
  const [openInfo, setOpenInfo] = useState(null)
  const { notify } = useCart()

  function openSocial(name) {
    notify(`Сообщество Tovario в ${name} скоро откроется`)
  }

  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__rights">
          © Tovario 2025–2026. Все права защищены. <br />
          Применяются рекомендательные технологии
        </p>

        <div className="footer__links">
          <div className="footer__links-part">
            <button className="footer__link" onClick={() => setOpenInfo('privacy')}>Политика конфиденциальности</button>
            <button className="footer__link" onClick={() => setOpenInfo('terms')}>Правила и условия</button>
            <button className="footer__link" onClick={() => setOpenInfo('cookies')}>Политика cookies</button>
          </div>

          <div className="footer__links-part">
            <button className="footer__link" onClick={() => setOpenInfo('delivery')}>Доставка</button>
            <button className="footer__link" onClick={() => setOpenInfo('contacts')}>Контакты</button>
            <Link className="footer__link" to="/about">О нас</Link>
          </div>
        </div>

        <div className="footer__links-social-networks">
          <button onClick={() => openSocial('VK')} aria-label="VK"><VK /></button>
          <button onClick={() => openSocial('X')} aria-label="X"><X /></button>
          <button onClick={() => openSocial('Telegram')} aria-label="Telegram"><TG /></button>
          <button onClick={() => openSocial('YouTube')} aria-label="YouTube"><Youtube /></button>
        </div>
      </div>

      {openInfo && (
        <Modal title={INFO_CONTENT[openInfo].title} onClose={() => setOpenInfo(null)}>
          {INFO_CONTENT[openInfo].body}
        </Modal>
      )}
    </footer>
  )
}

export default Footer
