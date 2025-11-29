require("dotenv").config();        

const app = require("./src/app");
const connectDb = require("./src/config/db");

const PORT = process.env.PORT || 3000;

// Connect MongoDB
connectDb();

// Default Route
app.get("/", (req, res) => {
  res.send("This is home route");
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});
