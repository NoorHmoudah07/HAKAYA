import { useState, useEffect } from 'react'

const API_URL = 'https://6b19855c024dcaf4a4c2594e.mockapi.io/pages'

function useCityData(cityId) {

    const [city, setCity] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {

        let ignore = false

        async function fetchCity() {

            setLoading(true)
            setError(null)
            setCity(null)

            try {

                const response = await fetch(API_URL)

                if (!response.ok) {
                    throw new Error('Failed to fetch data')
                }

                const data = await response.json()

                const selectedCity = data.find(
                    page => page.id === cityId
                )

                if (!selectedCity) {
                    throw new Error('City not found')
                }

                if (!ignore) {
                    setCity(selectedCity)
                }

            } catch (err) {

                if (!ignore) {
                    setError(err.message)
                }

            } finally {

                if (!ignore) {
                    setLoading(false)
                }

            }
        }

        fetchCity()

        return () => {
            ignore = true
        }

    }, [cityId])

    return { city, loading, error }
}

export default useCityData