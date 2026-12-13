const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config({ path: __dirname + "/.env" });

const app = express();

app.use(express.json());

// Database connection
connectDB();

// Notice routes
app.use("/notices", require("./routes/NoticeRoutes"));

app.get("/", (req, res) => {
  res.send("Notice API is running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
