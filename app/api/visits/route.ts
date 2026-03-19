// app/api/visits/route.ts
import { connectDB } from "@/lib/db";
import Visit from "@/models/Visit";

function todayStr() {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json().catch(() => ({}));
    const pageName = body.pageName || "unknown";
    const visitorId = body.visitorId; // ✅ Recibimos el ID del cliente
    const date = todayStr();

    let alreadyCounted = false;

    if (visitorId) {
      // ✅ Verifica si este visitorId ya fue contado para esta página+fecha
      const existing = await Visit.findOne({ 
        date, 
        page: pageName, 
        visitorIds: visitorId 
      });
      
      if (existing) {
        alreadyCounted = true;
      } else {
        // ✅ Agrega el visitorId y incrementa el contador en una sola operación
        await Visit.findOneAndUpdate(
          { date, page: pageName },
          { 
            $inc: { count: 1 },
            $addToSet: { visitorIds: visitorId } // ✅ Evita duplicados
          },
          { upsert: true, new: true }
        );
      }
    } else {
      // ✅ Fallback: cuenta sin validar visitorId (menos preciso)
      await Visit.updateOne(
        { date, page: pageName },
        { $inc: { count: 1 } },
        { upsert: true }
      );
    }

    // ✅ Respuesta con flag para que el frontend sepa si fue duplicado
    const [totals, today] = await Promise.all([
      Visit.aggregate([
        { $group: { _id: null, total: { $sum: "$count" } } }
      ]),
      Visit.aggregate([
        { $match: { date } },
        { $group: { _id: null, total: { $sum: "$count" } } }
      ])
    ]);

    return new Response(
      JSON.stringify({
        total: totals[0]?.total || 0,
        today: today[0]?.total || 0,
        alreadyCounted // ✅ Importante para el frontend
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Error en POST /api/visits:", err);
    return new Response(
      JSON.stringify({ error: "Error interno del servidor" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

// ✅ GET se mantiene igual (solo lectura de métricas)
export async function GET() {
  try {
    await connectDB();
    const date = todayStr();

    const [totals, todayTotal, breakdown] = await Promise.all([
      Visit.aggregate([
        { $group: { _id: null, total: { $sum: "$count" } } }
      ]),
      Visit.aggregate([
        { $match: { date } },
        { $group: { _id: null, total: { $sum: "$count" } } }
      ]),
      Visit.aggregate([
        { $match: { date } },
        { $sort: { count: -1 } },
        { $project: { _id: 0, page: 1, count: 1 } }
      ])
    ]);

    return new Response(
      JSON.stringify({
        total: totals[0]?.total || 0,
        today: todayTotal[0]?.total || 0,
        breakdown
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Error en GET /api/visits:", err);
    return new Response(
      JSON.stringify({ error: "Error interno del servidor" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}