import axios from "axios"
import { useEffect, useState } from "react"

const useApps = () => {
    const [appData, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error,setError] = useState(null)

    useEffect(() => {
        setLoading(true)
        axios('../appdata.json') 
        .then(data=>setProducts(data.data))
        .catch(err => setError(err))
        .finally(() => setLoading(false))
    }, [])

return {appData, loading, error}
}
export default useApps;