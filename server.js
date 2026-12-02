const express = require("express");

const app = express();
const PORT = 3000;

app.get("/status", (req, res) => {
  res.status(200).send("Server is running");
});

app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});
