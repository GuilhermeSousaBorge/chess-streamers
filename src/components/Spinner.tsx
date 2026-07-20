import './Spinner.css'

const Spinner = () => {
  return (
    <div className="spinner-container" role="status" aria-label="Carregando">
      <div className="spinner" />
    </div>
  )
}

export default Spinner
