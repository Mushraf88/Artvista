import { Link } from 'react-router-dom'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { useStore } from '../context/StoreContext'

export const money = (n) => '₹' + Number(n).toLocaleString('en-IN')

function ArtworkCard({ art, artistName }) {
  const { wishlist, toggleWishlist, addToCart } = useStore()
  const liked = wishlist.includes(art.id)
  return (
    <div className="art-card h-100">
      <div className="art-card-img">
        <Link to={`/artwork/${art.id}`}><img src={art.image} alt={art.title} loading="lazy" /></Link>
        <button className="heart-btn" onClick={() => toggleWishlist(art.id)} aria-label="Toggle wishlist">
          {liked ? <FaHeart color="#c0392b" /> : <FaRegHeart />}
        </button>
        <span className="cat-tag">{art.category}</span>
      </div>
      <div className="p-3">
        <Link to={`/artwork/${art.id}`} className="art-title">{art.title}</Link>
        {artistName && <div className="text-muted small">by {artistName}</div>}
        <div className="d-flex justify-content-between align-items-center mt-2">
          <strong className="fs-5">{money(art.price)}</strong>
          <button className="btn btn-dark btn-sm" onClick={() => addToCart(art.id)}>Add to Cart</button>
        </div>
      </div>
    </div>
  )
}

export default ArtworkCard
