import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { placeOrderApi } from '../service/apiService'
import { Loading, ServerError } from '../Components/State'
import { money } from '../Components/ArtworkCard'
import useArtData from '../context/useArtData'
import { useStore } from '../context/StoreContext'

function Checkout() {
  const { artworks, loading, error } = useArtData()
  const { cart, clearCart, user } = useStore()
  const [done, setDone] = useState(null)
  const [busy, setBusy] = useState(false)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    name: user?.name || '', email: user?.email || '', phone: '',
    address: '', city: '', state: '', pincode: '',
    payment: 'card', cardNumber: '', cardExpiry: '', cardCvv: '', upi: ''
  })

  const items = cart.map(c => ({ ...artworks.find(a => a.id === c.id), qty: c.qty })).filter(i => i.id)
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)

  if (!user) return <Navigate to="/login" state={{ from: '/checkout' }} replace />
  if (done) return (
    <div className="container text-center my-5 py-5">
      <h1>🎉 Thank you for your order!</h1>
      <p className="fs-5 mt-3">Order <strong>#{done.id}</strong> has been placed. We'll email a confirmation to {done.customer.email}.</p>
      <Link to="/shop" className="btn btn-dark mt-3">Continue shopping</Link>
    </div>
  )

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Required'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!/^\d{10}$/.test(form.phone)) e.phone = 'Enter a 10-digit number'
    if (!form.address.trim()) e.address = 'Required'
    if (!form.city.trim()) e.city = 'Required'
    if (!form.state.trim()) e.state = 'Required'
    if (!/^\d{6}$/.test(form.pincode)) e.pincode = 'Enter a 6-digit pincode'
    if (form.payment === 'card') {
      if (!/^\d{16}$/.test(form.cardNumber.replace(/\s/g, ''))) e.cardNumber = 'Enter 16 digits'
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.cardExpiry)) e.cardExpiry = 'MM/YY'
      if (!/^\d{3}$/.test(form.cardCvv)) e.cardCvv = '3 digits'
    }
    if (form.payment === 'upi' && !/^[\w.-]+@[\w]+$/.test(form.upi)) e.upi = 'Enter a valid UPI id'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async (ev) => {
    ev.preventDefault()
    if (!validate()) { toast.warning('Please fix the highlighted fields'); return }
    setBusy(true)
    // Demo payment: card/UPI details are NOT stored or sent anywhere.
    const order = {
      userId: user.id,
      customer: { name: form.name, email: form.email, phone: form.phone },
      address: { line: form.address, city: form.city, state: form.state, pincode: form.pincode },
      paymentMethod: form.payment,
      items: items.map(i => ({ id: i.id, title: i.title, price: i.price, qty: i.qty })),
      total,
      status: 'Placed',
      date: new Date().toISOString()
    }
    try {
      const res = await placeOrderApi(order)
      clearCart()
      setDone(res.data)
    } catch {
      toast.error('Could not place order. Is the server running?')
    } finally {
      setBusy(false)
    }
  }

  const field = (k, label, props = {}, col = 'col-md-6') => (
    <div className={col}>
      <label className="form-label">{label}</label>
      <input className={`form-control ${errors[k] ? 'is-invalid' : ''}`} value={form[k]} onChange={set(k)} {...props} />
      {errors[k] && <div className="invalid-feedback">{errors[k]}</div>}
    </div>
  )

  if (loading) return <Loading />
  if (error) return <ServerError />
  if (items.length === 0) return (
    <div className="container text-center my-5 py-5">
      <p className="fs-4">Your cart is empty.</p>
      <Link to="/shop" className="btn btn-dark">Browse artworks</Link>
    </div>
  )

  return (
    <div className="container my-5">
      <h1 className="section-title">Checkout</h1>
      <form onSubmit={submit} noValidate>
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="summary-box p-4 mb-4">
              <h4 className="mb-3">Customer Details</h4>
              <div className="row g-3">
                {field('name', 'Full name')}
                {field('email', 'Email', { type: 'email' })}
                {field('phone', 'Phone', { inputMode: 'numeric', maxLength: 10 })}
              </div>
            </div>
            <div className="summary-box p-4 mb-4">
              <h4 className="mb-3">Delivery Address</h4>
              <div className="row g-3">
                {field('address', 'Address', {}, 'col-12')}
                {field('city', 'City', {}, 'col-md-4')}
                {field('state', 'State', {}, 'col-md-4')}
                {field('pincode', 'Pincode', { inputMode: 'numeric', maxLength: 6 }, 'col-md-4')}
              </div>
            </div>
            <div className="summary-box p-4">
              <h4 className="mb-3">Payment</h4>
              <div className="d-flex gap-4 mb-3 flex-wrap">
                {[['card', 'Credit / Debit Card'], ['upi', 'UPI'], ['cod', 'Cash on Delivery']].map(([v, l]) => (
                  <div className="form-check" key={v}>
                    <input className="form-check-input" type="radio" name="pay" id={v} checked={form.payment === v} onChange={() => setForm({ ...form, payment: v })} />
                    <label className="form-check-label" htmlFor={v}>{l}</label>
                  </div>
                ))}
              </div>
              {form.payment === 'card' && (
                <div className="row g-3">
                  {field('cardNumber', 'Card number', { placeholder: '1234 5678 9012 3456', inputMode: 'numeric', maxLength: 19 }, 'col-12')}
                  {field('cardExpiry', 'Expiry (MM/YY)', { placeholder: 'MM/YY', maxLength: 5 })}
                  {field('cardCvv', 'CVV', { type: 'password', inputMode: 'numeric', maxLength: 3 })}
                </div>
              )}
              {form.payment === 'upi' && <div className="row g-3">{field('upi', 'UPI ID', { placeholder: 'name@bank' }, 'col-12')}</div>}
              {form.payment === 'cod' && <p className="text-muted mb-0">Pay in cash when your artwork is delivered.</p>}
              <small className="text-muted d-block mt-3">Demo payment interface — no real payment is processed.</small>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="summary-box p-4">
              <h4>Your Order</h4>
              {items.map(i => (
                <div key={i.id} className="d-flex justify-content-between mt-2">
                  <span>{i.title} × {i.qty}</span><span>{money(i.price * i.qty)}</span>
                </div>
              ))}
              <hr />
              <div className="d-flex justify-content-between fs-5"><strong>Total</strong><strong>{money(total)}</strong></div>
              <button className="btn btn-dark w-100 mt-4" disabled={busy}>{busy ? 'Placing order...' : 'Place Order'}</button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

export default Checkout
