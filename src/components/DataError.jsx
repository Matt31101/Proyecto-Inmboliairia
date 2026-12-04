import './DataError.css'

function DataError({
  title = 'No pudimos cargar la información',
  description = 'Puede ser un problema momentáneo de conexión. Inténtalo de nuevo.',
  onRetry,
}) {
  return (
    <div className="data-error" role="alert">
      <p className="eyebrow">Conexión</p>
      <h2>{title}</h2>
      <p>{description}</p>

      {onRetry && (
        <button className="btn btn--primary" type="button" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  )
}

export default DataError
