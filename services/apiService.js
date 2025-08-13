const axios = require("axios");
const { getBearerToken } = require("./authService");

// Fetch pollution data from the mock API (with caching and support for pagination)
const fetchPollutionData = async (country, page = 1, limit = 10) => {
  try {
    const bearerToken = await getBearerToken();

    // Fetch pollution data from the API using the bearer token
    const response = await axios.get(
      "https://be-recruitment-task.onrender.com/pollution",
      {
        params: {
          page,
          limit,
          ...(country ? { country } : {}),
        },
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${bearerToken}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error fetching pollution data:", error);
    return [];
  }
};

module.exports = { fetchPollutionData };
