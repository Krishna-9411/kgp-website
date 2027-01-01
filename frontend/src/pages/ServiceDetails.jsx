
import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import useServices from "../hooks/useServices";
import { getServiceIcon } from "../utils/serviceIcons";

import "../styles/ServiceDetails.css";

function ServiceDetails() {

    const { slug } = useParams();

    const { services, loading, error } = useServices();

    const service = services.find(
        item => item.slug === slug
    );

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (loading) {
        return (
            <div className="service-details-status">
                Loading service details...
            </div>
        );
    }

    if (error) {
        return (
            <div className="service-details-status" role="alert">
                {error}
            </div>
        );
    }

    if (!service) {
        return (
            <div className="service-details-status">

                <h1>Service Not Found</h1>

                <p>
                    The requested service is unavailable.
                </p>

                <Link to="/#services">
                    Explore Our Services
                </Link>

            </div>
        );
    }

    const Icon = getServiceIcon(service.slug);

    return (
        <>

            <section className="service-details-hero">

                <div className="service-details-container">

                    <nav
                        className="service-breadcrumb"
                        aria-label="Breadcrumb"
                    >
                        <Link to="/">Home</Link>
                        <span>/</span>
                        <Link to="/#services">Services</Link>
                        <span>/</span>
                        <span aria-current="page">
                            {service.ServiceName}
                        </span>
                    </nav>

                    <div className="service-details-grid">

                        <div className="service-details-content">

                            <span className="service-details-category">
                                {service.CategoryName}
                            </span>

                            <h1>{service.ServiceName}</h1>

                            <p>
                                {service.Description ||
                                    `Get professional assistance with your ${service.ServiceName} requirements.`}
                            </p>

                            <Link
                                to={`/contact?service=${encodeURIComponent(service.slug)}`}
                                className="service-details-btn"
                            >
                                Get Started
                                <ArrowRight size={18} />
                            </Link>

                        </div>

                        <div className="service-details-icon">

                            <Icon
                                size={100}
                                strokeWidth={1.3}
                                aria-hidden="true"
                            />

                        </div>

                    </div>

                </div>

            </section>

            <section className="service-overview">

                <div className="service-details-container">

                    <h2>
                        About {service.ServiceName}
                    </h2>

                    <p>
                        {service.Description ||
                            "Contact our team to learn more about this service and its registration requirements."}
                    </p>

                </div>

            </section>

        </>
    );
}

export default ServiceDetails;
