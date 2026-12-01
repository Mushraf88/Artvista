import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <div style={{ height: '70vh' }} className="d-flex justify-content-center align-items-center flex-column text-center">
      <h1 style={{ fontSize: '6rem' }}>404</h1>
      <h2 className="my-3">This page seems to have wandered off the gallery wall.</h2>
      <Link to="/" className="btn btn-dark">BACK TO HOME</Link>
    </div>
  )
}

export default Pnf
