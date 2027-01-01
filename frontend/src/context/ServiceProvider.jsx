
import { useState, useEffect } from "react";
import ServiceContext from "./ServiceContext";
import serviceApi from "../services/serviceApi";

function ServiceProvider({ children }) {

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

    return (
        <ServiceContext.Provider
            value={{
                categories,
                services,
                loading,
                error
            }}
        >
            {children}
        </ServiceContext.Provider>
    );
}

export default ServiceProvider;