import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 10000;

app.use(cors());
app.use(express.json());

let latestSignals = [];

app.get("/", (req, res) => {
  res.json({ status: "ok", endpoints: ["/update_signals", "/latest-signals"] });
});

app.post("/update_signals", (req, res) => {
  const body = req.body;

  if (!body || !body.pair || !body.direction) {
    return res.status(400).json({ ok: false, error: "Missing pair or direction" });
  }

  body.timestamp = new Date().toISOString();
  latestSignals.unshift(body);
  latestSignals = latestSignals.slice(0, 20);

  console.log("Received signal from MT4:", body);

  return res.json({ ok: true });
});

app.get("/latest-signals", (req, res) => {
  res.json(latestSignals);
});

app.listen(PORT, () => {
  console.log(`Signal server listening on port ${PORT}`);
});
