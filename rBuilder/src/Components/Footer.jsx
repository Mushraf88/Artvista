import { MdEmail } from 'react-icons/md'
import { FaFacebook, FaInstagram, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div style={{ backgroundColor: '#171412' }} className="container-fluid text-light pt-4 pb-3 mt-5">
      <div className="row px-lg-5">
        <div className="col-lg-4">
          <h4 className="mb-3">ArtVista</h4>
          <p style={{ textAlign: 'justify' }}>An online marketplace where independent artists sell original artworks directly to art lovers. Discover paintings, prints and more, and bring a story home.</p>
        </div>
        <div className="col-lg-4 mt-3 mt-lg-0">
          <h4>Explore</h4>
          <p><Link className="text-light text-decoration-none" to="/shop">Shop all artworks</Link></p>
          <p><Link className="text-light text-decoration-none" to="/wishlist">Wishlist</Link></p>
          <p><Link className="text-light text-decoration-none" to="/about">Artists & About</Link></p>
        </div>
        <div className="col-lg-4 mt-3 mt-lg-0">
          <h4>Contact Us</h4>
          <p><MdEmail /> hello@artvista.com</p>
          <p><FaPhoneAlt /> 6282152920</p>
          <div className="fs-5">
            <FaInstagram /><FaFacebook className="mx-3" /><FaWhatsapp />
          </div>
        </div>
      </div>
      <p className="text-center mt-3 mb-0">© 2026 ArtVista · Designed & built with ❤️ using React</p>
    </div>
  )
}

export default Footer
