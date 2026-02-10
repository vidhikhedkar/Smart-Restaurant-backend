const MenuItem = require("../models/MenuItem");
const Category = require("../models/Category");

exports.getMenu = async (req, res) => {
  const items = await MenuItem.find({ isAvailable: true }).populate("category");
  res.json(items);
};

exports.getCategories = async (req, res) => {
  const categories = await Category.find({ isActive: true });
  res.json(categories);
};
