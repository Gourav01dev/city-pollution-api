// A utility function to capitalize the first letter of each word
const capitalizeCityName = (name) => {
  return name
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ")
    .trim();
};

// A simple utility function to filter out invalid cities and format the city name
const filterCityData = (citiesData) => {
  const invalidKeywords = [
    "station",
    "plant",
    "area",
    "district",
    "unknown",
    "zone",
  ];

  return citiesData
    .filter(
      (city) =>
        !invalidKeywords.some((keyword) =>
          city.name.toLowerCase().includes(keyword)
        )
    )
    .map((city) => ({
      ...city,
      name: capitalizeCityName(city.name), // Format the city name
    }));
};

module.exports = { filterCityData };
