import Experience from "../models/experience.model.js";
import { User } from "../models/user.model.js";

export const getAllExperience = async (req, res) => {
    const { page = 1, limit = 10, username } = req.query;

    try {
        const skip = (page - 1) * limit;
        
        let query = {};
        if (username) {
            const user = await User.findOne({ username });
            if (!user) return res.status(404).json({ message: "User not found" });
            query.owner = user._id;
        }

        const results = await Experience.find(query)
            .skip(skip)
            .limit(parseInt(limit));

        res.json({ results });
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener los resultados' });
    }
};

export const postExperience  = async (req, res) => {
    try {
        const experiences = req.body.experience; 

        if (!Array.isArray(experiences) || experiences.length === 0) {
            return res.status(400).json({ message: "El array de experiencias es requerido" });
        }

        const validExperiences = experiences.map(exp => ({ ...exp, owner: req.user.id }));

        const savedExperiences = await Experience.insertMany(validExperiences);

        res.status(201).json({
            message: "Experiencias agregadas exitosamente",
            data: savedExperiences
        });
    } catch (error) {
        console.error("Error al insertar experiencias:", error);
        res.status(500).json({ message: "Error interno del servidor", error: error.message });
    }
} 