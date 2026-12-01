import { createContext, useContext, useEffect, useState } from 'react'
import { toast } from 'react-toastify'

const StoreContext = createContext(null)

const read = (key, fallback) => {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}

// Cart, wishlist and logged-in user. All persisted in localStorage.
export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => read('art_cart', []))          // [{id, qty}]
  const [wishlist, setWishlist] = useState(() => read('art_wishlist', [])) // [id]
  const [user, setUser] = useState(() => read('art_user', null))

  useEffect(() => { localStorage.setItem('art_cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { localStorage.setItem('art_wishlist', JSON.stringify(wishlist)) }, [wishlist])
  useEffect(() => { localStorage.setItem('art_user', JSON.stringify(user)) }, [user])

  const addToCart = (id, qty = 1) => {
    setCart(prev => {
      const found = prev.find(i => i.id === id)
      if (found) return prev.map(i => i.id === id ? { ...i, qty: i.qty + qty } : i)
      return [...prev, { id, qty }]
    })
    toast.success('Added to cart')
  }
  const updateQty = (id, qty) => {
    if (qty < 1) return
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i))
  }
  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id))
  const clearCart = () => setCart([])

  const toggleWishlist = (id) => {
    setWishlist(prev => {
      if (prev.includes(id)) { toast.info('Removed from wishlist'); return prev.filter(i => i !== id) }
      toast.success('Saved to wishlist')
      return [...prev, id]
    })
  }

  const login = (u) => setUser(u)
  const logout = () => { setUser(null); toast.info('Logged out') }

  const cartCount = cart.reduce((n, i) => n + i.qty, 0)

  return (
    <StoreContext.Provider value={{
      cart, cartCount, addToCart, updateQty, removeFromCart, clearCart,
      wishlist, toggleWishlist, user, login, logout
    }}>
      {children}
    </StoreContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useStore = () => useContext(StoreContext)
