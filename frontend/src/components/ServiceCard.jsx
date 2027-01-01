import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getServiceIcon } from "../utils/serviceIcons";
import "../styles/ServiceCard.css";

function ServiceCard({ service }) {

    const Icon = getServiceIcon(service.slug);

    return (
        <article className="service-card">

            <div className="service-card-icon">
                <Icon
                    size={30}
                    strokeWidth={1.8}
                    aria-hidden="true"
                />
            </div>

            <h3>{service.ServiceName}</h3>

            <p>
                {service.Description ||
                    "Professional assistance with your registration requirements."}
            </p>

            <Link
                to={`/services/${service.slug}`}
                className="service-card-link"
                aria-label={`Learn more about ${service.ServiceName}`}
            >
                Learn More
                <ArrowRight size={18} />
            </Link>

        </article>
    );
}

export default ServiceCard;