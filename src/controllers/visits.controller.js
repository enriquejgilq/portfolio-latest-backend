import { Visit } from "../models/visit.model.js";
import { User } from "../models/user.model.js";

export const getVisits = async (req, res) => {
  const { username } = req.query;

  try {
    let query = {};
    if (username) {
        const user = await User.findOne({ username });
        if (!user) return res.status(404).json({ message: "User not found" });
        query.owner = user._id;
    } else {
        return res.status(400).json({ message: "Username is required to fetch visits" });
    }

    let visit = await Visit.findOne(query);

    if (!visit) {
      visit = await Visit.create({ count: 1, owner: query.owner });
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
