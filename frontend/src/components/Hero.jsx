
import { Link } from "react-router-dom";
import heroImage from "../assets/hero.webp";
import "../styles/Hero.css";

function Hero() {

    return (
        <section className="hero-section" id="home">

            <div className="hero-container">

                <div className="hero-content">

                    <span className="hero-eyebrow">
                        Registration, Tax and Compliance
                    </span>

                    <h1>
                        Start, Register & Grow Your Business
                        <span> with Confidence.</span>
                    </h1>

                    <p className="hero-description">
                        Simplifying business registration,
                        taxation and statutory compliance
                        with professional guidance and
                        end-to-end support.
                    </p>

                    <div className="hero-actions">

                        <a
                            href="#services"
                            className="hero-btn-primary"
                        >
                            Explore Our Services →
                        </a>

                        <Link
                            to="/contact"
                            className="hero-btn-secondary"
                        >
                            Get Free Consultation
                        </Link>

                    </div>

                </div>

                <div className="hero-image">

                    <img
                        src={heroImage}
                        alt="Professional business consultants"
                        fetchPriority="high"
                    />

                </div>

            </div>

        </section>
    );
}

export default Hero;
