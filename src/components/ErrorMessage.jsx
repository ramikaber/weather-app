function ErrorMessage({ message }) {
  return (
    <div className="error">
      <span className="error__icon">⚠️</span>
      <p className="error__text">{message}</p>
    </div>
  );
}

export default ErrorMessage;
