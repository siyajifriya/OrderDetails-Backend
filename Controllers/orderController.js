import Order from "../Models/Order.js";

let counter = 10000; // simple incremental id

export const createOrder = async (req, res) => {
  try {
    // generate order id
    counter++;
    const orderId = `WOWKID${counter}`;

    // sample/dummy order details
    const orderData = {
      id: counter,
      orderid: orderId,
      ordermetaddetails: {
        customer_name: req.body.customer_name || "John Doe",
        address: req.body.address || "123 Street, City",
        contact_no: req.body.contact_no || "9876543210"
      },
      total_amount: req.body.total_amount || 500
    };

    const newOrder = await Order.create(orderData);

    res.status(201).json({ message: "Order created successfully", order: newOrder });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ created_at: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
