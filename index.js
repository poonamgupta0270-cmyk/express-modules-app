const express = require("express");
const os = require("os");
const dns = require("dns");

const readDataFile = require("./read");

const app = express();
const PORT = 3000;

/* TEST ROUTE */
app.get("/test", (req, res) => {
  res.send("Test route is working!");
});

/* READ FILE ROUTE */
app.get("/readfile", async (req, res) => {
  try {
    const data = await readDataFile();
    res.send(data);
  } catch (error) {
    res.status(500).send(error);
  }
});

/* SYSTEM DETAILS ROUTE */
app.get("/systemdetails", (req, res) => {
  const totalMemory = (os.totalmem() / 1024 / 1024 / 1024).toFixed(2);
  const freeMemory = (os.freemem() / 1024 / 1024 / 1024).toFixed(2);

  res.json({
    platform: os.platform(),
    totalMemory: `${totalMemory} GB`,
    freeMemory: `${freeMemory} GB`,
    cpuModel: os.cpus()[0].model,
    cpuCores: os.cpus().length   // Bonus
  });
});

/* GET IP ROUTE */
app.get("/getip", (req, res) => {
  dns.lookup("masaischool.com", { all: true }, (err, addresses) => {
    if (err) {
      res.status(500).send("DNS lookup failed");
    } else {
      res.json({
        hostname: "masaischool.com",
        addresses: addresses
      });
    }
  });
});

/* START SERVER */
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
