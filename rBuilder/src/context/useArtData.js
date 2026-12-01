import { useEffect, useState } from 'react'
import { getAllArtworksApi, getAllArtistsApi } from '../service/apiService'

// Loads all artworks and artists once per page (json-server on :3000)
export default function useArtData() {
  const [artworks, setArtworks] = useState([])
  const [artists, setArtists] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let live = true
    Promise.all([getAllArtworksApi(), getAllArtistsApi()])
      .then(([a, b]) => { if (live) { setArtworks(a.data); setArtists(b.data) } })
      .catch(() => { if (live) setError(true) })
      .finally(() => { if (live) setLoading(false) })
    return () => { live = false }
  }, [])

  return { artworks, artists, loading, error }
}
