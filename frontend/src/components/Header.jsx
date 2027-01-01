import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import useServices from "../hooks/useServices";
import "../styles/Header.css";

function Header() {

    const [menuOpen, setMenuOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);

    const {
        categories,
        services,
        loading,
        error
    } = useServices();


    const closeMenu = () => {
        setMenuOpen(false);
        setServicesOpen(false);
    };

    return (
        <header className="site-header">

            <nav className="header-container">

                <Link
                    to="/"
                    className="brand"
                    onClick={closeMenu}
                >
                    KG Professionals
                </Link>

                <button
                    type="button"
                    className="menu-toggle"
                    aria-expanded={menuOpen}
                    aria-controls="main-navigation"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? "Close" : "Menu"}
                </button>

                <div
                    id="main-navigation"
                    className={`nav-links ${menuOpen ? "open" : ""}`}
                >

                    <div className="services-dropdown">

                        <button
                            type="button"
                            className="dropdown-trigger"
                            aria-expanded={servicesOpen}
                            aria-controls="services-mega-menu"
                            onClick={() =>
                                setServicesOpen(!servicesOpen)
                            }
                        >
                            Services
                            <span className="dropdown-arrow">
                                {servicesOpen ? "⌃" : "⌄"}
                            </span>
                        </button>

                        {servicesOpen && (

                            <div
                                className="mega-menu"
                                id="services-mega-menu"
                            >

                                {loading && (
                                    <p>Loading services...</p>
                                )}

                                {error && (
                                    <p>{error}</p>
                                )}

                                {!loading && !error && (

                                    <div className="mega-menu-grid">

                                        {categories.map(category => (

                                            <div
                                                className="mega-menu-column"
                                                key={category.CategoryId}
                                            >

                                                <h3>
                                                    {category.CategoryName}
                                                </h3>

                                                {services
                                                    .filter(service =>
                                                        service.CategoryId ===
                                                        category.CategoryId
                                                    )
                                                    .map(service => (

                                                        <Link
                                                            key={service.ServiceId}
                                                            to={`/services/${service.slug}`}
                                                            onClick={closeMenu}
                                                        >
                                                            {service.ServiceName}
                                                        </Link>

                                                    ))
                                                }

                                            </div>

                                        ))}

                                    </div>

                                )}

                                <div className="mega-menu-footer">

                                    <p>
                                        Not sure which registration you need?
                                    </p>

                                    <Link
                                        to="/contact"
                                        onClick={closeMenu}
                                    >
                                        Talk to our experts →
                                    </Link>

                                </div>

                            </div>

                        )}

                    </div>

                    <NavLink to="/about" onClick={closeMenu}>
                        About Us
                    </NavLink>

                    <NavLink to="/resources" onClick={closeMenu}>
                        Resources
                    </NavLink>

                    <NavLink to="/contact" onClick={closeMenu}>
                        Contact Us
                    </NavLink>

                    <Link
                        to="/contact"
                        className="consultation-btn"
                        onClick={closeMenu}
                    >
                        Book a Consultation
                    </Link>

                </div>

            </nav>

        </header>
    );
}

export default Header;