import { Visit } from "../models/visit.model.js";

export const getVisits = async (req, res) => {
  try {
    let visit = await Visit.findOne();

    if (!visit) {
      visit = await Visit.create({ count: 1 });
    } else {
      visit.count += 1;
      await visit.save();
    }

    res.json({ visits: visit.count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
