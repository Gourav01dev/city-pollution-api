const axios = require("axios");
const NodeCache = require("node-cache");

// Cache for city descriptions and country
const cityCache = new NodeCache();

// Constant mapping for country codes to country names
const countryMapping = {
  PL: "Poland",
  DE: "Germany",
  ES: "Spain",
  FR: "France",
};

// Fetch city description from Wikipedia API
const getCityDescriptionAndCountry = async (cityName, countryCode) => {
  if (cityCache.has(cityName)) {
    return cityCache.get(cityName); // Return from cache
  }

  try {
    const response = await axios.get("https://en.wikipedia.org/w/api.php", {
      params: {
        action: "query",
        format: "json",
        prop: "extracts",
        exintro: true,
        exchars: 500,
        titles: cityName,
      },
    });

    const page = response.data.query.pages;
    const pageId = Object.keys(page)[0];

    let description = "Description not available.";
    let country = "Unknown";

    if (pageId !== "-1") {
      description = page[pageId].extract;
    }

    // Determine the country from the provided country code (from the parameters)
    country = countryMapping[countryCode] || "Unknown"; // If country code is invalid, return "Unknown"

    const cityData = { description, country };
    cityCache.set(cityName, cityData); // Cache the description and country
    return cityData;
  } catch (error) {
    console.error(`Error fetching Wikipedia data for ${cityName}:`, error);
    return { description: "Description not available.", country: "Unknown" };
  }
};

module.exports = { getCityDescriptionAndCountry };
