import { RefreshCw, TriangleAlert, WifiOff } from 'lucide-react'
import { describeError } from '../services/http.js'
import './ErrorState.css'

export default function ErrorState({ error, onRetry, compact = false }) {
  const { title, message } = describeError(error)
  const Icon = error?.kind === 'network' ? WifiOff : TriangleAlert

  return (
    <div className={`error-state${compact ? ' error-state--compact' : ''}`} role="alert">
      <span className="error-state__icon" aria-hidden="true">
        <Icon size={compact ? 18 : 26} />
      </span>
      <div className="error-state__body">
        <h2 className="error-state__title">{title}</h2>
        <p className="error-state__message">{message}</p>
      </div>
      {onRetry && (
        <button type="button" className="btn btn--primary btn--sm" onClick={onRetry}>
          <RefreshCw size={15} aria-hidden="true" />
          Try again
        </button>
      )}
    </div>
  )
}
