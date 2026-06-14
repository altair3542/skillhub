function LoadingState({ message = "Cargando información..." }) {
  return (
    <div className="feedback-card">
      <p>{message}</p>
    </div>
  )
}

export default LoadingState


