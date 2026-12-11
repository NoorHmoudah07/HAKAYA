
import { useState, useEffect } from "react";

function useData(id) {
    const [page, setPage] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch(
                    "https://6b1aa8dc9db001fe3a89c396.mockapi.io/jana_heritage/" + id
                );

                if (response.ok) {
                    const data = await response.json();
                    setPage(data);
                }
            } catch (error) {
                console.log("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, [id]);

    return { page, loading };
}

export default useData;
