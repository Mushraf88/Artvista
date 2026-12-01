export function Loading() {
  return <div className="text-center py-5 my-5"><div className="spinner-border" role="status" /></div>
}
export function ServerError() {
  return (
    <div className="text-center py-5 my-5">
      <h3>Could not load artworks</h3>
      <p className="text-muted">Make sure the JSON server is running: <code>cd server &amp;&amp; node index.js</code></p>
    </div>
  )
}
