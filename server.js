const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "ONLINE",
    server: "MLBB 2021 Experimental Server",
    message: "Server berhasil dijalankan!"
  });
});

app.get("/status", (req, res) => {
  res.json({
    online: true,
    players: 0,
    matchmaking: "NOT_READY"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server berjalan di port " + PORT);
});
