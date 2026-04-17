exports.checkout = (req, res) => {
    const { items, total_amount} = req.body;
    const userId = req.user.id;

    //1. Create the main order
    const orderID = await Order.createOrder(userId, total_amount);

    //2. Create order items
    for (const item of items) {
        await OrderItem.createOrderItem(orderID, item.Id, item.quantity, item.price);
    }

    res.status(201).json({ message: 'Order placed successfully', orderId: orderID });
};

