import { Link, Outlet } from "react-router-dom";

function MainLayout() {
    return (
        <>
            <header>
                <nav>
                    <Link to="/">Home</Link>
                    {" | "}
                    <Link to="/about">About Us</Link>
                    {" | "}
                    <Link to="/contact">Contact Us</Link>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>

            <footer>
                <p>KG Professionals. All rights reserved.</p>
            </footer>
        </>
    );
}

export default MainLayout;