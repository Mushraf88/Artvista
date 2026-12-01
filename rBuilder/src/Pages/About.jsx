import { Link } from 'react-router-dom'
import { Loading, ServerError } from '../Components/State'
import useArtData from '../context/useArtData'

function About() {
  const { artworks, artists, loading, error } = useArtData()

  return (
    <div>
      <div className="about-hero text-light text-center py-5">
        <div className="container py-4">
          <h1 className="display-5">About ArtVista</h1>
          <p className="fs-5 mx-auto" style={{ maxWidth: 700 }}>A marketplace that connects independent artists with people who love original art.</p>
        </div>
      </div>

      <div className="container my-5">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <h2 className="section-title text-start">Our Story</h2>
            <p style={{ fontSize: 19, textAlign: 'justify' }}>ArtVista was started to give artists a fair, simple way to sell their work online, and to give buyers a trustworthy place to discover original pieces. Every artwork is listed directly by its artist, with the story behind it.</p>
            <p style={{ fontSize: 19, textAlign: 'justify' }}>We handle secure checkout, careful packaging and delivery, so artists can focus on creating and collectors can focus on enjoying.</p>
            <div className="row text-center mt-4">
              <div className="col"><h3>{artists.length || '-'}</h3><small>Featured artists</small></div>
              <div className="col"><h3>{artworks.length || '-'}</h3><small>Artworks</small></div>
              <div className="col"><h3>100%</h3><small>Original</small></div>
            </div>
          </div>
          <div className="col-lg-6 d-flex gap-3 justify-content-center">
            <img src="/art/geometric-1.svg" alt="" className="hero-img" />
            <img src="/art/minimal-2.svg" alt="" className="hero-img mt-5" />
          </div>
        </div>
      </div>

      <div className="container my-5">
        <h2 className="section-title">Our Artists</h2>
        {loading ? <Loading /> : error ? <ServerError /> : (
          <div className="row g-4">
            {artists.map(a => {
              const works = artworks.filter(w => w.artistId === a.id)
              return (
                <div className="col-md-6" key={a.id}>
                  <div className="artist-box p-4 h-100 rounded">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div className="avatar">{a.initials}</div>
                      <div>
                        <h4 className="mb-0">{a.name}</h4>
                        <small className="text-muted">{a.specialty} · {a.location}</small>
                      </div>
                    </div>
                    <p>{a.bio}</p>
                    <div className="d-flex gap-2 mb-3">
                      {works.map(w => (
                        <Link to={`/artwork/${w.id}`} key={w.id}><img src={w.image} alt={w.title} title={w.title} className="mini-thumb" /></Link>
                      ))}
                    </div>
                    <Link to="/shop" className="btn btn-outline-dark btn-sm">Shop their work</Link>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default About
