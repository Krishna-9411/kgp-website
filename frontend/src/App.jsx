import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import Resources from "./pages/Resources";
import ServiceDetails from "./pages/ServiceDetails";

function App() {
    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>

                <Route index element={<Home />} />

                <Route path="resources" element={<Resources />} />

                <Route path="services/:slug" element={<ServiceDetails />} />

                <Route path="about" element={<About />} />

                <Route path="contact" element={<Contact />} />

            </Route>
        </Routes>
    );
}

export default App;