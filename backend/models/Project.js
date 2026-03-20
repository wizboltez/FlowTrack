const mongoose = require("../db");

const projectSchema = new mongoose.Schema({
  name: { type: String, required: true },
});

module.exports = mongoose.model("Project", projectSchema);