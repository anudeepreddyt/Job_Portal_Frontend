export function Alert({ error, success }) {
  return <>{error && <div className="alert error">{error}</div>}{success && <div className="alert success">{success}</div>}</>;
}

export function Loading({ text="Loading..." }) { return <div className="loading">{text}</div>; }
