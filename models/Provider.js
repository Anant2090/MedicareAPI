const mongoose = require("mongoose");

const ProviderSchema = new mongoose.Schema({
  npi: String,
  ptan: String,
  tin_last5: String,
  beneficiary: Object,
  claims: Array,
  checks: Array,
  patient_status: Array,
  appeals: Array
});

module.exports = mongoose.model("Provider", ProviderSchema);
