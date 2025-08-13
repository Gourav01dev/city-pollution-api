const express = require("express");
const citiesRoute = require("./routes/cities");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/cities", citiesRoute);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
