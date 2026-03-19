// models/Visit.ts
import mongoose from "mongoose";

const VisitSchema = new mongoose.Schema({
  date: { type: String, required: true, index: true },        // YYYY-MM-DD
  page: { type: String, required: true, index: true },        // ej: "landing-abogados"
  count: { type: Number, default: 0 },                        // total de visitas válidas
  visitorIds: { type: [String], default: [], index: true },   // ✅ IDs únicos de visitantes
});

// ✅ Índice compuesto único: evita documentos duplicados para misma fecha+página
VisitSchema.index({ date: 1, page: 1 }, { unique: true });

// ✅ Índice en visitorIds para búsquedas rápidas al validar si ya visitó
VisitSchema.index({ visitorIds: 1 });

export default mongoose.models.Visit || mongoose.model("Visit", VisitSchema);