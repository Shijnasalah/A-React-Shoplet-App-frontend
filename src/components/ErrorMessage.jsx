export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-box">
      <h3>Oops! Something went wrong.</h3>
      <p>{message || "We couldn't load the products. Please try again."}</p>
      {onRetry && <button className="btn btn-primary" onClick={onRetry}>Try again</button>}
    </div>
  );
}
