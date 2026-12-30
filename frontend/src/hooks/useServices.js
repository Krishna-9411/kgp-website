import { useState, useEffect } from "react";
import serviceApi from "../services/serviceApi";

function useServices() {

    const [categories, setCategories] = useState([]);
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        let active = true;

        const fetchData = async () => {

            try {

                const [categoryResponse, serviceResponse] =
                    await Promise.all([
                        serviceApi.getCategories(),
                        serviceApi.getAllServices()
                    ]);

                if (!active) return;

                setCategories(categoryResponse.data);
                setServices(serviceResponse.data);

            } catch (err) {

                if (!active) return;

                console.error(err);
                setError("Failed to load services.");

            } finally {

                if (active) {
                    setLoading(false);
                }

            }
        };

        fetchData();

        return () => {
            active = false;
        };

    }, []);

    return {
        categories,
        services,
        loading,
        error
    };
}

export default useServices;