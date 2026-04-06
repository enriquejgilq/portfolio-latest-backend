import { Visit } from "../models/visit.model.js";
import { User } from "../models/user.model.js";

// 1. Registra e incrementa la visita por Mes/Año (Público)
export const recordVisit = async (req, res) => {
  const { username } = req.query;

  try {
    if (!username) return res.status(400).json({ message: "Username is required" });

    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Obtenemos Mes (1-12) y Año actual
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();

    let visit = await Visit.findOne({ 
        owner: user._id, 
        month: currentMonth, 
        year: currentYear 
    });

    if (!visit) {
      visit = await Visit.create({ 
          count: 1, 
          owner: user._id, 
          month: currentMonth, 
          year: currentYear 
      });
    } else {
      visit.count += 1;
      await visit.save();
    }

    res.json({ 
        message: "Visit recorded",
        currentMonth: visit.count 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// 2. Consulta el historial de visitas (Dashboard/Estadísticas)
export const getVisitStats = async (req, res) => {
    const { username } = req.query;

    try {
        if (!username) return res.status(400).json({ message: "Username is required" });

        const user = await User.findOne({ username });
        if (!user) return res.status(404).json({ message: "User not found" });

        // Buscamos todos los registros (meses) de este usuario
        const history = await Visit.find({ owner: user._id }).sort({ year: -1, month: -1 });
        
        // Calculamos el total acumulado de todos los tiempos
        const totalOverall = history.reduce((sum, item) => sum + item.count, 0);

        res.json({ 
            username: user.username,
            totalOverall,
            history: history.map(h => ({
                month: h.month,
                year: h.year,
                count: h.count
            }))
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
