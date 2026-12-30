import api from "./api";

class ServiceApi {

    getCategories = async () => {
        const response = await api.get("/services/categories");

        return response.data;
    };

    getAllServices = async (CategoryId = null, slug = null) => {

        const params = {};

        if (CategoryId !== null) {
            params.CategoryId = CategoryId;
        }

        if (slug !== null) {
            params.slug = slug;
        }

        const response = await api.get("/services", {
            params
        });

        return response.data;
    };
}

export default new ServiceApi();