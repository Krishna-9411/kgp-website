import {
    UserCheck,
    Eye,
    Handshake,
    Headset,
    ShieldCheck
} from "lucide-react";

import "../styles/Benefits.css";

const benefits = [
    {
        id: 1,
        icon: UserCheck,
        title: "Professional Guidance",
        description: "Expert assistance at every step"
    },
    {
        id: 2,
        icon: Eye,
        title: "Transparent Process",
        description: "Clear and straightforward procedures"
    },
    {
        id: 3,
        icon: Handshake,
        title: "End-to-End Assistance",
        description: "From application to completion"
    },
    {
        id: 4,
        icon: Headset,
        title: "Dedicated Support",
        description: "Assistance throughout your journey"
    },
    {
        id: 5,
        icon: ShieldCheck,
        title: "Secure Documents",
        description: "Responsible handling of your documents"
    }
];

function Benefits() {

    return (
        <section className="benefits-section">

            <div className="benefits-container">

                {benefits.map(benefit => {

                    const Icon = benefit.icon;

                    return (
                        <div
                            className="benefit-card"
                            key={benefit.id}
                        >

                            <div className="benefit-icon">
                                <Icon
                                    size={28}
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />
                            </div>

                            <h3>{benefit.title}</h3>

                            <p>{benefit.description}</p>

                        </div>
                    );
                })}

            </div>

        </section>
    );
}

export default Benefits;