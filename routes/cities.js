const express = require("express");
const apiService = require("../services/apiService");
const wikipediaService = require("../services/wikipediaService");
const { filterCityData } = require("../utils/filterUtils");

const router = express.Router();

// Default pagination values
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;

// This is the main route to get enriched city data
router.get("/", async (req, res) => {
  try {
    // Step 1: Get pagination parameters from query
    const page = parseInt(req.query.page) || DEFAULT_PAGE;
    const limit = parseInt(req.query.limit) || DEFAULT_LIMIT;
    const country = req.query.country || "PL"; // Default to "PL" (Poland)

    // Step 2: Fetch data from the pollution mock API (with country, page, and limit)
    const { results: citiesData, meta: { page: pg, totalPages } = {} } =
      await apiService.fetchPollutionData(country, page, limit);

    // Step 3: Filter out invalid cities (e.g., stations, areas, etc.)
    const validCities = filterCityData(citiesData);

    // Step 4: Enrich valid cities with Wikipedia descriptions
    const enrichedCities = await Promise.all(
      validCities.map(async (city) => {
        const { description, country: ctry } =
          await wikipediaService.getCityDescriptionAndCountry(
            city.name,
            country
          );
        return {
          name: city.name,
          country: ctry, // Country fetched from Wikipedia
          pollution: city.pollution,
          description: description,
        };
      })
    );

    // Step 5: Send paginated response in the requested format
    res.status(200).json({
      page: pg,
      limit,
      total: Math.floor(totalPages * limit),
      cities: enrichedCities, // Paginated and enriched cities
    });
  } catch (error) {
    console.error("Error fetching cities data:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
