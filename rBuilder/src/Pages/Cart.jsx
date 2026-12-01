import { Link, useNavigate } from 'react-router-dom'
import { FaTrash } from 'react-icons/fa'
import { Loading, ServerError } from '../Components/State'
import { money } from '../Components/ArtworkCard'
import useArtData from '../context/useArtData'
import { useStore } from '../context/StoreContext'

function Cart() {
  const { artworks, loading, error } = useArtData()
  const { cart, updateQty, removeFromCart } = useStore()
  const navigate = useNavigate()

  const items = cart
    .map(c => ({ ...artworks.find(a => a.id === c.id), qty: c.qty }))
    .filter(i => i.id)
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)

  return (
    <div className="container my-5">
      <h1 className="section-title">Shopping Cart</h1>
      {loading ? <Loading /> : error ? <ServerError /> : items.length === 0 ? (
        <div className="text-center py-5">
          <p className="fs-4">Your cart is empty.</p>
          <Link to="/shop" className="btn btn-dark">Continue shopping</Link>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            {items.map(i => (
              <div key={i.id} className="cart-row d-flex gap-3 align-items-center mb-3 p-3">
                <Link to={`/artwork/${i.id}`}><img src={i.image} alt={i.title} className="cart-thumb" /></Link>
                <div className="flex-grow-1">
                  <Link to={`/artwork/${i.id}`} className="art-title">{i.title}</Link>
                  <div className="text-muted small">{i.category} · {i.size}</div>
                  <div className="mt-1">{money(i.price)}</div>
                </div>
                <div className="input-group qty-group">
                  <button className="btn btn-outline-dark btn-sm" onClick={() => updateQty(i.id, i.qty - 1)}>−</button>
                  <span className="input-group-text bg-white">{i.qty}</span>
                  <button className="btn btn-outline-dark btn-sm" onClick={() => updateQty(i.id, Math.min(i.stock, i.qty + 1))}>+</button>
                </div>
                <strong style={{ minWidth: 90 }} className="text-end">{money(i.price * i.qty)}</strong>
                <button className="btn btn-link text-danger" onClick={() => removeFromCart(i.id)} aria-label="Remove"><FaTrash /></button>
              </div>
            ))}
          </div>
          <div className="col-lg-4">
            <div className="summary-box p-4">
              <h4>Order Summary</h4>
              <div className="d-flex justify-content-between mt-3"><span>Subtotal</span><span>{money(subtotal)}</span></div>
              <div className="d-flex justify-content-between"><span>Delivery</span><span>Free</span></div>
              <hr />
              <div className="d-flex justify-content-between fs-5"><strong>Total</strong><strong>{money(subtotal)}</strong></div>
              <button className="btn btn-dark w-100 mt-4" onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
              <Link to="/shop" className="btn btn-outline-dark w-100 mt-2">Continue Shopping</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart
