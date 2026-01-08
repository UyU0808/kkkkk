const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const LOG_FILE = path.join(__dirname, "location.log");

// 座標を受け取ってログ保存
app.post("/location", (req, res) => {
  const { lat, lon, accuracy } = req.body;

  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0] ||
    req.socket.remoteAddress;

  const time = new Date().toISOString();

  const log = `${time} | IP: ${ip} | LAT: ${lat} | LON: ${lon} | ACC: ${accuracy}m\n`;

  fs.appendFile(LOG_FILE, log, err => {
    if (err) {
      console.error(err);
      return res.status(500).send("error");
    }
    res.send("saved");
  });
});

// 公開対応
const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port " + PORT);
});
