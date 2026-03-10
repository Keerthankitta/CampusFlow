function Loading() {
  return (
    <div className="loading-skeleton">
      <div className="skeleton-stats">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="skeleton-card" />
        ))}
      </div>
      <div className="skeleton-table">
        <div className="skeleton-header" />
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="skeleton-row" />
        ))}
      </div>
    </div>
  )
}

export default Loading
