import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Badge from '@mui/material/Badge'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { FaHeart, FaShoppingCart, FaUserCircle, FaPaintBrush } from 'react-icons/fa'
import { useStore } from '../context/StoreContext'

function Header() {
  const { cartCount, wishlist, user, logout } = useStore()
  const navigate = useNavigate()

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="sticky" sx={{ background: '#171412' }}>
        <Toolbar className="flex-wrap gap-2">
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            <Link to="/" className="text-light text-decoration-none brand">
              <FaPaintBrush className="me-2" color="#c9a24d" />ArtVista
            </Link>
          </Typography>
          <NavLink to="/" end className="nav-item-link">HOME</NavLink>
          <NavLink to="/shop" className="nav-item-link">SHOP</NavLink>
          <NavLink to="/about" className="nav-item-link">ARTISTS & ABOUT</NavLink>

          <Link to="/wishlist" className="text-light mx-3 fs-5" aria-label="Wishlist">
            <Badge badgeContent={wishlist.length} color="error"><FaHeart /></Badge>
          </Link>
          <Link to="/cart" className="text-light mx-3 fs-5" aria-label="Cart">
            <Badge badgeContent={cartCount} color="warning"><FaShoppingCart /></Badge>
          </Link>

          {user ? (
            <div className="d-flex align-items-center gap-2">
              <span className="small"><FaUserCircle className="me-1" />{user.name.split(' ')[0]}</span>
              <button className="btn btn-outline-light btn-sm" onClick={() => { logout(); navigate('/') }}>Logout</button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-sm gold-btn">Login / Register</Link>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header
