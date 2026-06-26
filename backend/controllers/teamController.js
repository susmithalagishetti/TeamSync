const Team = require("../models/Team");
const Activity = require("../models/Activity");

// Create Team
const createTeam = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Team name is required",
      });
    }

    const team = await Team.create({
      name,
      description,
      owner: req.user.id,
      members: [req.user.id],
    });

    await Activity.create({
      user: req.user.name || "User",
      action: `created team "${name}"`,
    });

    res.status(201).json({
      message: "Team Created Successfully",
      team,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Teams
const getTeams = async (req, res) => {
  try {
    const teams = await Team.find()
      .populate("owner", "name email")
      .populate("members", "name email");

    res.status(200).json(teams);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createTeam,
  getTeams,
};