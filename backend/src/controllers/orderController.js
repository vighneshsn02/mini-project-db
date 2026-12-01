// ============================================================================
// Order Controller
// Simulated Commerce Flow: Cart -> Checkout -> Status Lifecycle Tracking
// ============================================================================

import crypto from 'crypto';
import { memoryStore, persistStore } from '../config/db.js';

// Valid 6-stage lifecycle statuses
const VALID_STATUSES = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

// ----------------------------------------------------------------------------
// POST /api/orders
// ----------------------------------------------------------------------------
export const createOrder = async (req, res) => {
  try {
    const { items, address, payment_method = 'Cash on Delivery' } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Order must contain at least one item.'
      });
    }

    if (!address || !address.street || !address.city || !address.phone) {
      return res.status(400).json({
        success: false,
        message: 'Complete shipping address (street, city, phone) is required.'
      });
    }

    let calculatedTotal = 0;
    const validatedItems = [];

    // Process and validate items & deduct stock
    for (const item of items) {
      const product = memoryStore.products.find(p => p.id === (item.product_id || item.id));
      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product with ID ${item.product_id || item.id} no longer exists.`
        });
      }

      const qty = Number(item.quantity) || 1;
      const price = Number(product.price);
      calculatedTotal += price * qty;

      // Adjust stock
      product.stock = Math.max(0, product.stock - qty);

      validatedItems.push({
        id: crypto.randomUUID(),
        product_id: product.id,
        name: product.name,
        artisan_id: product.artisan_id,
        quantity: qty,
        price,
        image_url: product.image_url
      });
    }

    const orderId = crypto.randomUUID();
    const newOrder = {
      id: orderId,
      customer_id: req.user.id,
      customer_name: req.user.name,
      customer_email: req.user.email,
      total_amount: calculatedTotal,
      address,
      items: validatedItems,
      status: 'confirmed', // Starts confirmed in simulated checkout
      payment_method,
      payment_status: payment_method.toLowerCase().includes('upi') ? 'paid' : 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    memoryStore.orders.unshift(newOrder);
    persistStore();

    res.status(201).json({
      success: true,
      message: 'Order placed successfully! The artisan has been notified.',
      order: newOrder
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ success: false, message: 'Server error processing order.' });
  }
};

// ----------------------------------------------------------------------------
// GET /api/orders
// ----------------------------------------------------------------------------
export const getOrders = async (req, res) => {
  try {
    let userOrders = [];

    if (req.user.role === 'admin') {
      userOrders = [...memoryStore.orders];
    } else if (req.user.role === 'artisan') {
      const artisanId = req.user.artisanId;
      // Filter orders that contain items belonging to this artisan
      userOrders = memoryStore.orders.filter(order =>
        order.items && order.items.some(item => item.artisan_id === artisanId)
      );
    } else {
      // Customer sees only their own orders
      userOrders = memoryStore.orders.filter(o => o.customer_id === req.user.id);
    }

    res.json({
      success: true,
      total: userOrders.length,
      orders: userOrders
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving orders.' });
  }
};

// ----------------------------------------------------------------------------
// GET /api/orders/:id
// ----------------------------------------------------------------------------
export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const order = memoryStore.orders.find(o => o.id === id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    // Authorization: customer who placed it, artisan with items in it, or admin
    const isOwner = order.customer_id === req.user.id;
    const isOrderArtisan = req.user.role === 'artisan' && order.items.some(i => i.artisan_id === req.user.artisanId);
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isOrderArtisan && !isAdmin) {
      return res.status(403).json({ success: false, message: 'Access denied to this order.' });
    }

    res.json({
      success: true,
      order
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving order details.' });
  }
};

// ----------------------------------------------------------------------------
// PUT /api/orders/:id/status (Artisan / Admin)
// ----------------------------------------------------------------------------
export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${VALID_STATUSES.join(', ')}`
      });
    }

    const order = memoryStore.orders.find(o => o.id === id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    order.status = status;
    order.updated_at = new Date().toISOString();
    persistStore();

    if (status === 'delivered') {
      order.payment_status = 'paid';
    }

    res.json({
      success: true,
      message: `Order status updated to '${status}'.`,
      order
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error updating order status.' });
  }
};
