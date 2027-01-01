
import { useState } from "react";
import useServices from "../hooks/useServices";
import ServiceCard from "./ServiceCard";
import "../styles/ServiceSection.css";

function ServiceSection() {

    const {
        categories,
        services,
        loading,
        error
    } = useServices();
    console.log("Category:", categories[0]);
console.log("Service:", services[0]);

    const [selectedCategory, setSelectedCategory] =
        useState(null);

    const activeCategory =
        selectedCategory ?? categories[0]?.CategoryId;

    const filteredServices = services.filter(
        service =>
            service.CategoryId === activeCategory
    );

    return (
        <section
            className="services-section"
            id="services"
        >

            <div className="services-container">

                <div className="services-heading">

                    <span className="services-eyebrow">
                        Our Services
                    </span>

                    <h2>
                        Every registration your business
                        needs, in one place.
                    </h2>

                    <p>
                        Professional solutions for every
                        stage of your business journey.
                    </p>

                </div>

                {loading ? (

                    <p className="services-status">
                        Loading services...
                    </p>

                ) : error ? (

                    <p className="services-status" role="alert">
                        {error}
                    </p>

                ) : (

                    <>

                        <div className="service-category-tabs">

                            {categories.map(category => (

                                <button
                                    type="button"
                                    key={category.CategoryId}
                                    className={`category-tab ${
                                        activeCategory === category.CategoryId
                                            ? "active"
                                            : ""
                                    }`}
                                    aria-pressed={
                                        activeCategory === category.CategoryId
                                    }
                                    onClick={() =>
                                        setSelectedCategory(category.CategoryId)
                                    }
                                >
                                    {category.CategoryName}
                                </button>

                            ))}

                        </div>

                        <div className="services-grid">

                            {filteredServices.map(service => (

                                <ServiceCard
                                    key={service.ServiceID}
                                    service={service}
                                />

                            ))}

                        </div>

                        {filteredServices.length === 0 && (

                            <p className="services-status">
                                No services available in
                                this category.
                            </p>

                        )}

                    </>

                )}

            </div>

        </section>
    );
}

export default ServiceSection;
