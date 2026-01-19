const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/login", (req, res) => {
  res.json({ token: "demo-token" });
});

app.post("/escrow", (req, res) => {
  res.json({ escrowId: "demo-escrow-id" });
});

app.post("/release", (req, res) => {
  res.json({ status: "released" });
});

app.listen(PORT, () => {
  console.log("Backend running on port " + PORT);
});
