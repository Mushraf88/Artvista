import { Link } from 'react-router-dom'
import ArtworkCard from '../Components/ArtworkCard'
import { Loading, ServerError } from '../Components/State'
import useArtData from '../context/useArtData'

const categories = [
  { name: 'Abstract', img: '/art/abstract-2.svg' },
  { name: 'Landscape', img: '/art/landscape-2.svg' },
  { name: 'Geometric', img: '/art/geometric-2.svg' },
  { name: 'Minimal', img: '/art/minimal-1.svg' },
]

function Home() {
  const { artworks, artists, loading, error } = useArtData()
  const artistName = (id) => artists.find(a => a.id === id)?.name
  const featured = artworks.filter(a => a.featured).slice(0, 4)
  const trending = artworks.filter(a => a.trending).slice(0, 4)

  return (
    <div>
      {/* Hero banner */}
      <div className="hero d-flex align-items-center">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 text-light py-5">
              <p className="text-uppercase letter-wide gold-text">Original art · Independent artists</p>
              <h1 className="display-3 fw-bold">Bring a story home.</h1>
              <p className="fs-5 my-4">Discover original paintings and prints from talented artists, delivered to your door.</p>
              <Link to="/shop" className="btn btn-lg gold-btn me-3">Shop Artworks</Link>
              <Link to="/about" className="btn btn-lg btn-outline-light">Meet the Artists</Link>
            </div>
            <div className="col-lg-6 d-none d-lg-flex justify-content-center gap-3">
              <img src="/art/abstract-1.svg" alt="Featured art" className="hero-img" />
              <img src="/art/landscape-1.svg" alt="Featured art" className="hero-img mt-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="container my-5">
        <h2 className="section-title">Shop by Category</h2>
        <div className="row g-4">
          {categories.map(c => (
            <div className="col-6 col-lg-3" key={c.name}>
              <Link to={`/shop?category=${c.name}`} className="cat-card">
                <img src={c.img} alt={c.name} />
                <span>{c.name}</span>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {loading ? <Loading /> : error ? <ServerError /> : (
        <>
          {/* Featured */}
          <div className="container my-5">
            <h2 className="section-title">Featured Artworks</h2>
            <div className="row g-4">
              {featured.map(a => (
                <div className="col-12 col-sm-6 col-lg-3" key={a.id}><ArtworkCard art={a} artistName={artistName(a.artistId)} /></div>
              ))}
            </div>
          </div>

          {/* Trending */}
          <div className="container my-5">
            <h2 className="section-title">Trending Now</h2>
            <div className="row g-4">
              {trending.map(a => (
                <div className="col-12 col-sm-6 col-lg-3" key={a.id}><ArtworkCard art={a} artistName={artistName(a.artistId)} /></div>
              ))}
            </div>
            <div className="text-center mt-4"><Link to="/shop" className="btn btn-dark px-4">View all artworks</Link></div>
          </div>
        </>
      )}

      {/* Artist CTA */}
      <div className="cta-band text-center text-light py-5">
        <h2>Are you an artist?</h2>
        <p className="mb-3">Join our marketplace and reach art lovers across India.</p>
        <Link to="/about" className="btn gold-btn">Learn more</Link>
      </div>
    </div>
  )
}

export default Home
