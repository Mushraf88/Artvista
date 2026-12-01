import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ArtworkCard from '../Components/ArtworkCard'
import { Loading, ServerError } from '../Components/State'
import useArtData from '../context/useArtData'

const CATEGORIES = ['All', 'Abstract', 'Landscape', 'Geometric', 'Minimal']

function Shop() {
  const { artworks, artists, loading, error } = useArtData()
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')
  const category = params.get('category') || 'All'

  const artistName = (id) => artists.find(a => a.id === id)?.name || ''

  const list = useMemo(() => {
    const q = search.trim().toLowerCase()
    let out = artworks.filter(a =>
      (category === 'All' || a.category === category) &&
      (!q || a.title.toLowerCase().includes(q) || artistName(a.artistId).toLowerCase().includes(q) || a.category.toLowerCase().includes(q))
    )
    if (sort === 'low') out = [...out].sort((a, b) => a.price - b.price)
    if (sort === 'high') out = [...out].sort((a, b) => b.price - a.price)
    return out
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [artworks, artists, search, sort, category])

  const setCategory = (c) => (c === 'All' ? setParams({}) : setParams({ category: c }))

  return (
    <div className="container my-5">
      <h1 className="section-title">Shop Artworks</h1>

      <div className="row g-3 align-items-center mb-4">
        <div className="col-lg-5">
          <input className="form-control" placeholder="Search by title, artist or category..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="col-lg-3">
          <select className="form-select" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="default">Sort: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>
        <div className="col-lg-4 text-lg-end text-muted">{list.length} artwork{list.length !== 1 && 's'}</div>
      </div>

      <div className="d-flex flex-wrap gap-2 mb-4">
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setCategory(c)} className={`btn btn-sm rounded-pill ${category === c ? 'btn-dark' : 'btn-outline-dark'}`}>{c}</button>
        ))}
      </div>

      {loading ? <Loading /> : error ? <ServerError /> : list.length === 0 ? (
        <p className="text-center text-muted py-5 fs-5">No artworks match your search.</p>
      ) : (
        <div className="row g-4">
          {list.map(a => (
            <div className="col-12 col-sm-6 col-lg-3" key={a.id}><ArtworkCard art={a} artistName={artistName(a.artistId)} /></div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Shop
