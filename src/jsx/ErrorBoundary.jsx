import { Component } from 'react'
import '../UI/ErrorBoundary.scss'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    // В реальном проекте здесь была бы отправка в систему мониторинга ошибок.
    console.error('Tovario crashed:', error, info)
  }

  handleReload = () => {
    window.location.reload()
  }

  handleHome = () => {
    this.setState({ hasError: false })
    window.location.assign('/')
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div className="crash-screen">
        <h1 className="crash-screen__title">Не удалось загрузить страницу</h1>
        <p className="crash-screen__text">
          Что-то пошло не так на нашей стороне. Попробуйте обновить страницу — обычно это помогает.
        </p>
        <div className="crash-screen__actions">
          <button className="crash-screen__primary" onClick={this.handleReload}>
            Обновить страницу
          </button>
          <button className="crash-screen__secondary" onClick={this.handleHome}>
            На главную
          </button>
        </div>
      </div>
    )
  }
}

export default ErrorBoundary
