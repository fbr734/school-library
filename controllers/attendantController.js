const Attendant = require("../models/Attendant");

exports.createAttendant = async (req, res) => {
  try {
    const attendant = await Attendant.create(req.body);

    res.status(201).json(attendant);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

exports.getAttendants = async (req, res) => {
  const attendants = await Attendant.find();

  res.json(attendants);
};