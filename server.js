require("./db");
const express = require("express");
const app = express();

app.use(express.json());
app.use("/api/provider", require("./routes/provider.routes"));

app.listen(5000, () => console.log("API running on port 5000"));
