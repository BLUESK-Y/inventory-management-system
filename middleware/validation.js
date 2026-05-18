const validateItem = (req, res, next) => {
  const { name, category, quantity, price } = req.body;

  if (!name || !category || !quantity || !price) {
    return res.status(400).json({
      success: false,
      message: 'All fields are required: name, category, quantity, price',
    });
  }

  if (typeof quantity !== 'number' || quantity < 0) {
    return res.status(400).json({
      success: false,
      message: 'Quantity must be a positive number',
    });
  }

  if (typeof price !== 'number' || price < 0) {
    return res.status(400).json({
      success: false,
      message: 'Price must be a positive number',
    });
  }

  next();
};

module.exports = validateItem;