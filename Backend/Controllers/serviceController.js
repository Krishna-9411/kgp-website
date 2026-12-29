const sql = require("mssql");
const { pool } = require("../Config/db");

class ServiceController {

    getCategories = async (req, res) => {
        try {
            const poolPromise = await pool;

            const result = await poolPromise.request()
                .input('Flag', 'ServiceCategoriesMaster')
                .execute("ServiceCategories");

            res.status(200).json({
                success: true,
                data: result.recordset
            });

        } catch (error) {
            console.error(error);

            res.status(500).json({
                success: false,
                message: "Failed to fetch categories"
            });
        }
    }

    getAllServices = async (req, res) => {
        try {
            const {CategoryId, slug} = req.query;

            const poolPromise = await pool;

            console.log("Database connected");

            const result = await poolPromise.request()
                .input('Flag', 'ServiceMaster')
                .input('CategoryId', CategoryId)
                .input('slug', slug)
                .execute("ServiceCategories");

            res.status(200).json({
                success: true,
                data: result.recordset
            });

        } catch (error) {
            console.error(error);

            res.status(500).json({
                success: false,
                message: "Failed to fetch services"
            });
        }
    }
}

module.exports = ServiceController;