# City Pollution API

This project provides a backend service that fetches city pollution data, processes it, and enriches it with city descriptions and country information. The endpoint returns a list of cities with pollution data, including a brief description of each city and its country.

## Project Flow

1. **Fetch Pollution Data**:

   - The service retrieves pollution data from the external mock API (`https://be-recruitment-task.onrender.com/pollution`).
   - It includes city names and their corresponding pollution levels.

2. **Filter Invalid Data**:

   - The raw data from the API may contain entries that are not actual cities (e.g., stations, areas, plants, or zones).
   - We filter these out by checking the city name against a predefined list of invalid keywords (like "station", "plant", "area", etc.).
   - Only valid cities are included in the final response.

3. **Enrich Data**:

   - For each valid city, we fetch a short description from the Wikipedia API using the city name.
   - We also assign the country based on a country code parameter (e.g., "PL" for Poland, "DE" for Germany, etc.).
   - Country information is obtained using a constant mapping of country codes to names.

4. **Return Processed Data**:
   - After filtering and enriching the data, we return the information in the following format:
     ```json
     {
       "page": 1,
       "limit": 10,
       "total": 50,
       "cities": [
         {
           "name": "Warsaw",
           "country": "Poland",
           "pollution": 58.2,
           "description": "Warsaw is the capital of Poland..."
         },
         ...
       ]
     }
     ```

## How to Run the Project

### Prerequisites

- **Node.js**: Ensure that Node.js is installed. You can download it from [here](https://nodejs.org/).
- **npm**: Node package manager is used to manage the project dependencies.

### Steps to Run Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Gourav01dev/city-pollution-api.git
   cd city-pollution-api
   ```

2 **Install dependencies**:

```bash
npm install

```

3 **Run the application:**:

```bash
npm run dev
```

This will start the server on http://localhost:3000.

4 **Test the API**:
You can test the /cities endpoint using tools like Postman or curl:

```bash
curl "http://localhost:3000/cities?page=1&limit=10&country=PL&refreshToken=xyz456"
```

### API Documentation

/cities (GET)
Fetches a list of cities enriched with pollution data and descriptions.

Query Parameters:

page (optional): The page number (default is 1).

limit (optional): Number of cities per page (default is 10).

country (optional): The country code (e.g., PL for Poland, DE for Germany, etc.).

refreshToken (optional): The refresh token used to authenticate the pollution API Default = "xyz456".

**Response Example**:

```bash
{
  "page": 1,
  "limit": 10,
  "total": 50,
  "cities": [
    {
      "name": "Warsaw",
      "country": "Poland",
      "pollution": 58.2,
      "description": "Warsaw is the capital and largest city of Poland. It is located on the Vistula River..."
    },
    {
      "name": "Berlin",
      "country": "Germany",
      "pollution": 60.1,
      "description": "Berlin is the capital and largest city of Germany. It is located in northeastern Germany..."
    }
  ]
}
```

### Data Filtering Process

The data filtering is done in the following steps:

**Invalid Keywords**:
We filter out entries that contain certain keywords in their names, such as:

- station

- plant

- area

- district

- unknown

- zone

**City Validation**:

The city names are cleaned and normalized by capitalizing the first letter of each word.

Invalid entries that contain these keywords are excluded from the result.

Final Data:
After filtering, the valid cities are returned with the pollution data and enriched with Wikipedia descriptions.

Country Mapping
The country is determined using a constant mapping based on the country code passed as a parameter:

- PL – Poland

- DE – Germany

- ES – Spain

- FR – France

If a country code is not provided or the code is invalid, the country is set to "Unknown".

**Caching**
The service uses NodeCache to cache the city descriptions and country data for faster access and to reduce the number of requests to external services (like Wikipedia). The cache is set to expire after 1 hour by default.

City Description and Country Caching: Once the description and country data for a city are fetched, they are cached for future requests.

Pollution Data Caching: Pollution data is also cached to avoid redundant calls to the external API.

**Assumptions**
The external pollution API provides data in a certain format, and we assume that data corruption is handled based on known patterns (e.g., "station", "plant").

The country code is provided as part of the query parameters (e.g., PL for Poland).

The Wikipedia API is used for city descriptions based on city names.
Limitations
The data enrichment is limited by the quality and availability of the Wikipedia content.

If a city name isn't available on Wikipedia or the description is missing, the system defaults to "Description not available."

The project relies on third-party services (like the pollution API and Wikipedia), which may have rate limits.
