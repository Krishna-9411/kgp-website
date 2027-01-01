import { useContext } from "react";
import ServiceContext from "../context/ServiceContext";

function useServices() {

    const context = useContext(ServiceContext);

    if (!context) {
        throw new Error(
            "useServices must be used within ServiceProvider"
        );
    }

    return context;
}

export default useServices;