import Experience from "../models/experience.model.js";
import { User } from "../models/user.model.js";

export const getAllExperience = async (req, res) => {
    const { page = 1, limit = 10, username } = req.query;

    try {
        const skip = (page - 1) * limit;
        
        let query = {};
        
        if (username) {
            // Caso 1: Vista Pública (por username)
            const user = await User.findOne({ username });
            if (!user) return res.status(404).json({ message: "User not found" });
            query.owner = user._id;
        } else if (req.user && req.user.id) {
            // Caso 2: Vista Dashboard (usuario logueado)
            query.owner = req.user.id;
        } else {
            // Caso 3: Ni username ni login (error de seguridad)
            return res.status(400).json({ message: "Username is required or user must be logged in" });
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
        let experiences = req.body.experience; 

        // Si no mandan el campo "experience" pero mandan datos directos, lo metemos en un array
        if (!experiences && req.body.company) {
            experiences = [req.body];
        }

        if (!Array.isArray(experiences) || experiences.length === 0) {
            return res.status(400).json({ message: "Se requiere al menos una experiencia para guardar" });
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
};

// 3. Actualizar una experiencia (Privado)
export const updateExperience = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        const experience = await Experience.findOneAndUpdate(
            { _id: id, owner: req.user.id },
            updateData,
            { new: true }
        );

        if (!experience) return res.status(404).json({ message: "Experiencia no encontrada o no tienes permiso" });

        res.json({ message: "Experiencia actualizada", data: experience });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar la experiencia" });
    }
};

// 4. Eliminar una experiencia (Privado)
export const deleteExperience = async (req, res) => {
    try {
        const { id } = req.params;

        const experience = await Experience.findOneAndDelete({ _id: id, owner: req.user.id });

        if (!experience) return res.status(404).json({ message: "Experiencia no encontrada o no tienes permiso" });

        res.json({ message: "Experiencia eliminada correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar la experiencia" });
    }
}; 