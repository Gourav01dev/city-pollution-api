const axios = require("axios");
const NodeCache = require("node-cache");

// Create a cache instance for the token (TTL set to token's expiration time)
const tokenCache = new NodeCache({ stdTTL: 60, checkperiod: 60 }); // Token expires in 60 seconds

// Fetch the bearer token using the refresh token
const getBearerToken = async (refreshToken = "xyz456") => {
  // Check if the token is cached and still valid
  if (tokenCache.has("bearerToken")) {
    return tokenCache.get("bearerToken");
  }

  try {
    const response = await axios.post(
      "https://be-recruitment-task.onrender.com/auth/refresh",
      {
        refreshToken,
      },
      {
        headers: {
          accept: "application/json",
          "Content-Type": "application/json",
        },
      }
    );

    const { token, expiresIn } = response.data;

    // Cache the token with the TTL (time to live) based on the expiration time
    tokenCache.set("bearerToken", token, expiresIn); // Cache for the time the token is valid (60 seconds)
    return token;
  } catch (error) {
    console.error("Error fetching bearer token:", error);
    throw new Error("Unable to fetch bearer token.");
  }
};

module.exports = { getBearerToken };
