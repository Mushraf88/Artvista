import { Link } from 'react-router-dom'
import ArtworkCard from '../Components/ArtworkCard'
import { Loading, ServerError } from '../Components/State'
import useArtData from '../context/useArtData'
import { useStore } from '../context/StoreContext'

function Wishlist() {
  const { artworks, artists, loading, error } = useArtData()
  const { wishlist } = useStore()
  const items = artworks.filter(a => wishlist.includes(a.id))

  return (
    <div className="container my-5">
      <h1 className="section-title">My Wishlist</h1>
      {loading ? <Loading /> : error ? <ServerError /> : items.length === 0 ? (
        <div className="text-center py-5">
          <p className="fs-4">You haven't saved any artworks yet.</p>
          <Link to="/shop" className="btn btn-dark">Discover artworks</Link>
        </div>
      ) : (
        <div className="row g-4">
          {items.map(a => (
            <div className="col-12 col-sm-6 col-lg-3" key={a.id}>
              <ArtworkCard art={a} artistName={artists.find(x => x.id === a.artistId)?.name} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Wishlist
