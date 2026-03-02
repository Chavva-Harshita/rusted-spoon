const Reservation = require("../models/Reservation");

const createReservation = async (req, res) => {
  const reservation = await Reservation.create(req.body);
  res.status(201).json({
    message: "Reservation successful",
    reservation,
  });
};

const getReservations = async (req, res) => {
  const reservations = await Reservation.find();
  res.json(reservations);
};

module.exports = { createReservation, getReservations };