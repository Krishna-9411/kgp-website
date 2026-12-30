import { Outlet } from "react-router-dom";
import Header from "../components/Header";

function MainLayout() {
    return (
        <>
            <Header />

            <main>
                <Outlet />
            </main>

            <footer>
                <p>
                    KG Professionals. All rights reserved.
                </p>
            </footer>
        </>
    );
}

export default MainLayout;