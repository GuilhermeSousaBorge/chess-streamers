import './ErrorMessage.css'

interface ErrorMessageProps {
  message: string
  onRetry: () => void
}

const ErrorMessage = ({ message, onRetry }: ErrorMessageProps) => {
  return (
    <div className="error-container" role="alert">
      <span className="error-icon" aria-hidden="true">⚠️</span>
      <p className="error-text">{message}</p>
      <button type="button" className="error-retry" onClick={onRetry}>
        Tentar novamente
      </button>
    </div>
  )
}

export default ErrorMessage
