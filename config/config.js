require("dotenv").config();

module.exports = {
    PORT: process.env.PORT || 3000,
    API_KEY: process.env.OMDB_API_KEY
};