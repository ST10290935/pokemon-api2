const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const knex = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());


app.get("/", (req, res) => {
  res.send("Hello from Pokemon API");
});


app.get("/creatures", async (req, res) => {
  try {
    const creatures = await knex("Creature").select("*");
    res.json(creatures);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// 🧩 Add new creature
app.post("/creatures", async (req, res) => {
  try {
    const { name, sprite } = req.body;
    const [id] = await knex("Creature").insert({ name, sprite });
    res.json({ id, name, sprite });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// 🧩 Sync multiple creatures
app.post("/creatures/sync", async (req, res) => {
  try {
    const creatures = req.body.creatures;
    for (const c of creatures) {
      await knex("Creature").insert(c);
    }
    res.json({ message: "Sync complete" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// 🧠 Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
