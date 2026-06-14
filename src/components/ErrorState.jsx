function ErrorState({ message = "Ocurrió un error inesperado.", onRetry }) {
  return (
    <div className="feedback-card error-card">
      <h2>Algo salió mal</h2>

      <p>{message}</p>

      {onRetry && (
        <button className="button" onClick={onRetry}>
          Intentar nuevamente
        </button>
      )}
    </div>
  );
}

export default ErrorState;
