const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let db = { foods: [], waiters: [] };

// load db
try {
  db = JSON.parse(fs.readFileSync("db.json"));
} catch {}

// save
function save() {
  fs.writeFileSync("db.json", JSON.stringify(db, null, 2));
}

// ================= FOODS =================
app.get("/foods", (req, res) => {
  res.json(db.foods);
});

app.post("/foods", (req, res) => {
  db.foods.unshift(req.body);
  save();
  res.json({ ok: true });
});

// ================= WAITERS =================
app.get("/waiters", (req, res) => {
  res.json(db.waiters);
});

app.post("/waiters", (req, res) => {
  db.waiters.unshift(req.body);
  save();
  res.json({ ok: true });
});

// busy update
app.put("/waiters/:id", (req, res) => {
  let w = db.waiters.find(x => x.id == req.params.id);

  if (w) {
    w.freeAt = req.body.freeAt;
    save();
  }

  res.json({ ok: true });
});

app.listen(3000, () => console.log("🚀 API ishlayapti"));