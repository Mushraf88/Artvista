import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { findUserByEmailApi, registerApi } from '../service/apiService'
import { useStore } from '../context/StoreContext'

// Used for both /login and /register
function Auth({ register = false }) {
  const { login } = useStore()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from || '/'
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    const email = form.email.trim().toLowerCase()
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast.warning('Enter a valid email')
    if (form.password.length < 6) return toast.warning('Password must be at least 6 characters')
    if (register) {
      if (!form.name.trim()) return toast.warning('Enter your name')
      if (form.password !== form.confirm) return toast.warning('Passwords do not match')
    }
    setBusy(true)
    try {
      const existing = (await findUserByEmailApi(email)).data
      if (register) {
        if (existing.length) return toast.error('An account with this email already exists')
        const res = await registerApi({ name: form.name.trim(), email, password: form.password })
        login({ id: res.data.id, name: res.data.name, email: res.data.email })
        toast.success('Account created. Welcome!')
        navigate(redirectTo, { replace: true })
      } else {
        const u = existing[0]
        if (!u || u.password !== form.password) return toast.error('Invalid email or password')
        login({ id: u.id, name: u.name, email: u.email })
        toast.success(`Welcome back, ${u.name.split(' ')[0]}!`)
        navigate(redirectTo, { replace: true })
      }
    } catch {
      toast.error('Server not reachable. Start the JSON server and try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth-wrap d-flex align-items-center justify-content-center py-5">
      <div className="summary-box p-4 p-md-5" style={{ width: '100%', maxWidth: 440 }}>
        <h2 className="text-center mb-4">{register ? 'Create account' : 'Welcome back'}</h2>
        <form onSubmit={submit} noValidate>
          {register && (
            <div className="mb-3">
              <label className="form-label">Full name</label>
              <input className="form-control" value={form.name} onChange={set('name')} />
            </div>
          )}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" value={form.email} onChange={set('email')} />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" value={form.password} onChange={set('password')} />
          </div>
          {register && (
            <div className="mb-3">
              <label className="form-label">Confirm password</label>
              <input type="password" className="form-control" value={form.confirm} onChange={set('confirm')} />
            </div>
          )}
          <button className="btn btn-dark w-100" disabled={busy}>{busy ? 'Please wait...' : register ? 'Register' : 'Login'}</button>
        </form>
        <p className="text-center mt-4 mb-0">
          {register
            ? <>Already have an account? <Link to="/login" state={location.state}>Login</Link></>
            : <>New to ArtVista? <Link to="/register" state={location.state}>Create an account</Link></>}
        </p>
      </div>
    </div>
  )
}

export default Auth
