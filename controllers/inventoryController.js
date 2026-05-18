let inventory = require('../model/inventoryData');

// GET all items + filter by category or quantity + search by name
const getAllItems = (req, res) => {
  let result = inventory;
  const { category, quantity, search } = req.query;

  if (category) {
    result = result.filter((item) => item.category.toLowerCase() === category.toLowerCase());
  }

  if (quantity) {
    result = result.filter((item) => item.quantity <= parseInt(quantity));
  }

  if (search) {
    result = result.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()));
  }

  res.status(200).json({
    success: true,
    count: result.length,
    data: result,
  });
};

// GET single item by id
const getItemById = (req, res) => {
  const item = inventory.find((i) => i.id === parseInt(req.params.id));

  if (!item) {
    return res.status(404).json({ success: false, message: 'Item not found' });
  }

  res.status(200).json({ success: true, data: item });
};

// POST add new item
const addItem = (req, res) => {
  const { name, category, quantity, price } = req.body;

  const newItem = {
    id: inventory.length + 1,
    name,
    category,
    quantity,
    price,
  };

  inventory.push(newItem);

  res.status(201).json({ success: true, message: 'Item added', data: newItem });
};

// PUT update item
const updateItem = (req, res) => {
  const index = inventory.findIndex((i) => i.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Item not found' });
  }

  inventory[index] = { ...inventory[index], ...req.body };

  res.status(200).json({ success: true, message: 'Item updated', data: inventory[index] });
};

// DELETE item
const deleteItem = (req, res) => {
  const index = inventory.findIndex((i) => i.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Item not found' });
  }

  const deleted = inventory.splice(index, 1);

  res.status(200).json({ success: true, message: 'Item deleted', data: deleted[0] });
};

module.exports = { getAllItems, getItemById, addItem, updateItem, deleteItem };