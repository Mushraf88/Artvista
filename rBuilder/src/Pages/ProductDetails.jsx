import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { getAllArtistsApi, getArtworkApi } from '../service/apiService'
import { useStore } from '../context/StoreContext'
import { money } from '../Components/ArtworkCard'
import { Loading } from '../Components/State'

function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, wishlist, toggleWishlist } = useStore()
  const [art, setArt] = useState(null)
  const [artist, setArtist] = useState(null)
  const [qty, setQty] = useState(1)
  const [state, setState] = useState('loading')

  useEffect(() => {
    let live = true
    setState('loading')
    getArtworkApi(id)
      .then(async res => {
        const artists = await getAllArtistsApi()
        if (!live) return
        setArt(res.data)
        setArtist(artists.data.find(a => a.id === res.data.artistId))
        setState('ok')
      })
      .catch(() => { if (live) setState('error') })
    return () => { live = false }
  }, [id])

  if (state === 'loading') return <Loading />
  if (state === 'error') return (
    <div className="text-center py-5 my-5">
      <h3>Artwork not found</h3>
      <Link to="/shop" className="btn btn-dark mt-3">Back to shop</Link>
    </div>
  )

  const liked = wishlist.includes(art.id)

  return (
    <div className="container my-5">
      <nav className="mb-4 small"><Link to="/shop">Shop</Link> / {art.category} / {art.title}</nav>
      <div className="row g-5">
        <div className="col-lg-6">
          <img src={art.image} alt={art.title} className="img-fluid rounded shadow detail-img" />
        </div>
        <div className="col-lg-6">
          <span className="badge text-bg-dark mb-2">{art.category}</span>
          <h1>{art.title}</h1>
          <p className="text-muted fs-5">by {artist?.name}</p>
          <h2 className="my-3">{money(art.price)}</h2>
          <p style={{ fontSize: '19px' }}>{art.description}</p>

          <table className="table table-sm w-auto">
            <tbody>
              <tr><th className="pe-4">Medium</th><td>{art.medium}</td></tr>
              <tr><th>Size</th><td>{art.size}</td></tr>
              <tr><th>Year</th><td>{art.year}</td></tr>
              <tr><th>Availability</th><td>{art.stock > 0 ? `${art.stock} in stock` : 'Sold out'}</td></tr>
            </tbody>
          </table>

          <div className="d-flex align-items-center gap-3 my-4">
            <div className="input-group qty-group">
              <button className="btn btn-outline-dark" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span className="input-group-text bg-white">{qty}</span>
              <button className="btn btn-outline-dark" onClick={() => setQty(q => Math.min(art.stock, q + 1))}>+</button>
            </div>
            <button className="btn btn-dark btn-lg" disabled={art.stock < 1} onClick={() => addToCart(art.id, qty)}>Add to Cart</button>
            <button className="btn btn-outline-danger btn-lg" onClick={() => toggleWishlist(art.id)} aria-label="Wishlist">
              {liked ? <FaHeart /> : <FaRegHeart />}
            </button>
          </div>
          <button className="btn gold-btn" disabled={art.stock < 1} onClick={() => { addToCart(art.id, qty); navigate('/cart') }}>Buy Now</button>

          {artist && (
            <div className="artist-box mt-5 p-4 rounded">
              <div className="d-flex align-items-center gap-3 mb-2">
                <div className="avatar">{artist.initials}</div>
                <div>
                  <h5 className="mb-0">{artist.name}</h5>
                  <small className="text-muted">{artist.specialty} · {artist.location}</small>
                </div>
              </div>
              <p className="mb-2">{artist.bio}</p>
              <Link to="/about">More about our artists →</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
