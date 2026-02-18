import Cart from "../models/Cart.js";

export const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate("products.product");
    res.json(cart);
  } catch {
    res.status(500).json({ message: "Server Error" });
  }
};

export const addToCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) cart = await Cart.create({ user: req.user.id, products: [] });

    const { productId, qty } = req.body;
    const index = cart.products.findIndex(p => p.product.toString() === productId);

    if (index > -1) cart.products[index].quantity += qty;
    else cart.products.push({ product: productId, quantity: qty });

    await cart.save();
    res.json({ message: "Added" });
  } catch {
    res.status(500).json({ message: "Error" });
  }
};

export const removeItem = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    cart.products = cart.products.filter(p => p.product.toString() !== req.params.id);
    await cart.save();
    res.json({ message: "Removed" });
  } catch {
    res.status(500).json({ message: "Error" });
  }
};
