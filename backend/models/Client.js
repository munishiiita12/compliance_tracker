const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
  company_name: { type: String, required: true },
  country: { type: String, default: '' },
  entity_type: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Client', clientSchema);
