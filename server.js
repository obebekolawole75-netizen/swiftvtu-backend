const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// PUT YOUR VTPASS KEYS HERE
const API_KEY = "YOUR_API_KEY";
const SECRET_KEY = "YOUR_SECRET_KEY";

app.get("/", (req, res) => {
  res.send("SwiftVTU Backend Running");
});

// Buy Airtime
app.post("/buy-airtime", async (req, res) => {
  const { phone, amount, network } = req.body;

  try {
    const response = await axios.post(
      "https://api.vtpass.com/api/pay",
      {
        request_id: Date.now(),
        serviceID: network,
        billersCode: phone,
        variation_code: "",
        amount: amount,
        phone: phone
      },
      {
        headers: {
          "api-key": API_KEY,
          "secret-key": SECRET_KEY
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Transaction failed" });
  }
});

app.listen(process.env.PORT || 3000);