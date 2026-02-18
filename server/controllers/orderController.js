import Order from "../models/Order.js";

// CLIENT PLACE ORDER
export const placeOrder = async (req, res) => {
  try {
    if (!req.session.user || !req.session.user.id) {
      return res.status(401).json({ success: false, message: "Login required" });
    }

    const { items, totalAmount, address } = req.body;
    if (!items || items.length === 0)
      return res.status(400).json({ success: false, message: "Cart is empty" });
    if (!totalAmount || totalAmount <= 0)
      return res.status(400).json({ success: false, message: "Invalid total amount" });
    if (!address || address.trim() === "")
      return res.status(400).json({ success: false, message: "Address required" });

    const order = await Order.create({
      user: req.session.user.id,
      items,
      totalAmount,
      address,
      status: "Pending", // default status
    });

    res.json({ success: true, message: "Order placed", order });
  } catch (err) {
    console.error("Place Order Error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// CLIENT GET MY ORDERS
export const getMyOrders = async (req, res) => {
  try {
    if (!req.session.user || !req.session.user.id)
      return res.status(401).json({ success: false, message: "Login required" });

    const orders = await Order.find({ user: req.session.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    console.error("Get My Orders Error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// ADMIN GET ALL ORDERS
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "fullName email").sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    console.error("Get All Orders Error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// ADMIN UPDATE ORDER STATUS
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) return res.status(400).json({ success: false, message: "Status required" });

    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    res.json({ success: true, message: "Status updated", order });
  } catch (err) {
    console.error("Update Order Status Error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// ADMIN DELETE ORDER
export const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    res.json({ success: true, message: "Order deleted" });
  } catch (err) {
    console.error("Delete Order Error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};
