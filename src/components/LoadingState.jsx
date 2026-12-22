import './LoadingState.css'

export default function LoadingState({ cityName }) {
  return (
    <div className="loading" role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Loading weather{cityName ? ` for ${cityName}` : ''}…</span>

      <div className="loading__top" aria-hidden="true">
        <div className="card loading__current">
          <span className="skeleton" style={{ width: '45%', height: 18 }} />
          <span className="skeleton" style={{ width: 150, height: 64, marginTop: 24 }} />
          <span className="skeleton" style={{ width: '55%', height: 18, marginTop: 20 }} />
        </div>
        <div className="loading__details">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="card">
              <span className="skeleton" style={{ width: '50%', height: 14 }} />
              <span className="skeleton" style={{ width: '70%', height: 26, marginTop: 14 }} />
            </div>
          ))}
        </div>
      </div>

      <div className="card" aria-hidden="true">
        <span className="skeleton" style={{ width: 140, height: 14, marginBottom: 16 }} />
        <div className="loading__hours">
          {Array.from({ length: 8 }, (_, index) => (
            <span key={index} className="skeleton" style={{ height: 96 }} />
          ))}
        </div>
      </div>

      <div className="card" aria-hidden="true">
        <span className="skeleton" style={{ width: 140, height: 14, marginBottom: 16 }} />
        {Array.from({ length: 7 }, (_, index) => (
          <span key={index} className="skeleton" style={{ height: 36, marginTop: index ? 10 : 0 }} />
        ))}
      </div>
    </div>
  )
}
