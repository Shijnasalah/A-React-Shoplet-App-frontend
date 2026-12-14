export default function LoadingSpinner({ text = "Loading products..." }) {
  return (
  <div className="status-box">
    <span className="spinner" />
    <p>{text}</p>
    </div>
  )
}
