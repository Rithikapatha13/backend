const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
  'mongodb+srv://rithikapatha1310:root@cluster0.phcfxb9.mongodb.net/explorer?appName=Cluster0'
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("MongoDB Error:", err));

const CompanySchema = new mongoose.Schema({
  id: Number,
  name: String,
  location: String,
  industry: String
});

const Company = mongoose.model("Company", CompanySchema);

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.get("/companies", async (req, res) => {
  try {
    const data = await Company.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Error fetching data" });
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
