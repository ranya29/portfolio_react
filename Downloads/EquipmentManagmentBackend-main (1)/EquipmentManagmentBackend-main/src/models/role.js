const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true, 
    unique: true,
    enum: ["admin", "user"], // ✅ Seuls ces rôles sont autorisés
    trim: true 
  },
  permissions: [{ 
    type: String 
  }] // ✅ Optionnel : pour gérer les permissions plus tard
}, {
  timestamps: true // ✅ Ajoute createdAt et updatedAt automatiquement
});

module.exports = mongoose.model("Role", roleSchema);