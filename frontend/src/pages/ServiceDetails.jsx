import { useParams } from "react-router-dom";

function ServiceDetails() {

    const { slug } = useParams();

    return (
        <div style={{ padding: "40px" }}>

            <h1>Service Details</h1>

            <p>Selected Service: {slug}</p>

        </div>
    );
}

export default ServiceDetails;