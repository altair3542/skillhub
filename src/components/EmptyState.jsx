function EmptyState({ message = "No hay resultados disponibles."}) {
  return (
    <div className="feedback-card">
      <h2>Sin resultados</h2>
      <p>{message}</p>
    </div>
  )
}

export default EmptyState
