const Menu = require("../models/Menu");

const getMenuItems = async (req, res) => {
  const items = await Menu.find();
  res.json(items);
};

const createMenuItem = async (req, res) => {
  const item = await Menu.create(req.body);
  res.status(201).json(item);
};

module.exports = { getMenuItems, createMenuItem };