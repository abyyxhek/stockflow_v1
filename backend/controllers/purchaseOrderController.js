const PurchaseOrder = require('../models/PurchaseOrder');
const Product = require('../models/Product');
const Movement = require('../models/Movement');

// Create a new purchase order
exports.createPurchaseOrder = async (req, res) => {
  try {
    const { supplierId, supplierName, items, notes, expectedDeliveryDate } = req.body;

    // Generate order number
    const orderNumber = 'PO' + Date.now().toString().slice(-8);

    // Calculate totals
    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const taxAmount = subtotal * 0.18; // 18% GST
    const totalAmount = subtotal + taxAmount;

    const purchaseOrder = new PurchaseOrder({
      orderNumber,
      supplierId,
      supplierName,
      items,
      subtotal,
      taxAmount,
      totalAmount,
      balanceAmount: totalAmount,
      notes,
      expectedDeliveryDate,
      createdBy: req.user?.username || 'Purchase Staff'
    });

    await purchaseOrder.save();

    res.status(201).json({ success: true, purchaseOrder });
  } catch (error) {
    console.error('Error creating purchase order:', error);
    res.status(500).json({ success: false, message: 'Failed to create purchase order', error: error.message });
  }
};

// Get all purchase orders
exports.getAllPurchaseOrders = async (req, res) => {
  try {
    const orders = await PurchaseOrder.find()
      .populate('supplierId', 'name email phone')
      .populate('items.productId', 'name sku')
      .sort({ createdDate: -1 });

    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error('Error getting purchase orders:', error);
    res.status(500).json({ success: false, message: 'Failed to get purchase orders' });
  }
};

// Get single purchase order
exports.getPurchaseOrder = async (req, res) => {
  try {
    const order = await PurchaseOrder.findById(req.params.id)
      .populate('supplierId', 'name email phone address gstNumber')
      .populate('items.productId', 'name sku');

    if (!order) {
      return res.status(404).json({ success: false, message: 'Purchase order not found' });
    }

    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error('Error getting purchase order:', error);
    res.status(500).json({ success: false, message: 'Failed to get purchase order' });
  }
};

// Update purchase order
exports.updatePurchaseOrder = async (req, res) => {
  try {
    const { items, notes, expectedDeliveryDate } = req.body;
    
    const order = await PurchaseOrder.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Purchase order not found' });
    }

    // Only allow updates if order is in Draft status
    if (order.status !== 'Draft') {
      return res.status(400).json({ success: false, message: 'Can only edit draft orders' });
    }

    // Recalculate totals if items changed
    if (items) {
      const subtotal = items.reduce((sum, item) => sum + item.total, 0);
      const taxAmount = subtotal * 0.18;
      const totalAmount = subtotal + taxAmount;
      
      order.items = items;
      order.subtotal = subtotal;
      order.taxAmount = taxAmount;
      order.totalAmount = totalAmount;
      order.balanceAmount = totalAmount - order.paidAmount;
    }

    if (notes !== undefined) order.notes = notes;
    if (expectedDeliveryDate) order.expectedDeliveryDate = expectedDeliveryDate;

    await order.save();
    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error('Error updating purchase order:', error);
    res.status(500).json({ success: false, message: 'Failed to update purchase order' });
  }
};

// Update purchase order status
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const updateData = { status };

    if (status === 'Sent') {
      updateData.sentDate = new Date();
    } else if (status === 'Fully Received') {
      updateData.receivedDate = new Date();
    }

    const order = await PurchaseOrder.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ success: false, message: 'Purchase order not found' });
    }

    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error('Error updating purchase order:', error);
    res.status(500).json({ success: false, message: 'Failed to update purchase order' });
  }
};

// Receive items from purchase order
exports.receiveItems = async (req, res) => {
  try {
    const { receivedItems, actualDeliveryDate } = req.body;
    const order = await PurchaseOrder.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Purchase order not found' });
    }

    // Update product quantities and create movement entries
    for (const receivedItem of receivedItems) {
      const item = order.items.find(i => i.productId.toString() === receivedItem.productId);
      if (item) {
        // Validate received quantity doesn't exceed remaining quantity
        const remainingQty = item.quantity - (item.receivedQuantity || 0);
        if (receivedItem.quantity > remainingQty) {
          return res.status(400).json({ 
            success: false, 
            message: `Cannot receive ${receivedItem.quantity} units, only ${remainingQty} remaining for product ${item.productId}` 
          });
        }
        
        // Validate received quantity is positive
        if (receivedItem.quantity <= 0) {
          return res.status(400).json({ 
            success: false, 
            message: 'Received quantity must be greater than 0' 
          });
        }
        
        // Update received quantity
        item.receivedQuantity = (item.receivedQuantity || 0) + receivedItem.quantity;
        
        // Update product stock
        await Product.findByIdAndUpdate(
          receivedItem.productId,
          { $inc: { quantity: receivedItem.quantity } }
        );

        // Create stock movement entry
        const movement = new Movement({
          type: 'In',
          productId: receivedItem.productId,
          quantity: receivedItem.quantity,
          recordedBy: req.user?.username || 'Purchase Staff',
          date: new Date(),
          notes: `Received against PO: ${order.orderNumber}`
        });
        await movement.save();
      }
    }

    // Update order status based on received items
    const allReceived = order.items.every(item => (item.receivedQuantity || 0) >= item.quantity);
    const partiallyReceived = order.items.some(item => (item.receivedQuantity || 0) > 0);

    if (allReceived) {
      order.status = 'Fully Received';
      order.receivedDate = new Date();
    } else if (partiallyReceived) {
      order.status = 'Partially Received';
    }

    // Update delivery tracking
    if (actualDeliveryDate) {
      order.deliveryTracking = order.deliveryTracking || {};
      order.deliveryTracking.actualDelivery = new Date(actualDeliveryDate);
    }

    await order.save();

    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error('Error receiving items:', error);
    res.status(500).json({ success: false, message: 'Failed to receive items' });
  }
};

// Add payment to purchase order
exports.addPayment = async (req, res) => {
  try {
    const { amount, paymentMethod, referenceNumber, notes } = req.body;
    const order = await PurchaseOrder.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Purchase order not found' });
    }

    // Validate payment amount
    const paymentAmount = parseFloat(amount);
    if (isNaN(paymentAmount) || paymentAmount <= 0) {
      return res.status(400).json({ success: false, message: 'Payment amount must be a positive number' });
    }

    // Add payment
    order.payments.push({
      amount: parseFloat(amount),
      paymentDate: new Date(),
      paymentMethod,
      referenceNumber,
      notes
    });

    // Update paid amount and balance
    order.paidAmount = (order.paidAmount || 0) + parseFloat(amount);
    order.balanceAmount = order.totalAmount - order.paidAmount;

    // Update payment status
    if (order.balanceAmount <= 0) {
      order.paymentStatus = 'Paid';
      order.balanceAmount = 0;
    } else if (order.paidAmount > 0) {
      order.paymentStatus = 'Partial';
    }

    await order.save();

    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error('Error adding payment:', error);
    res.status(500).json({ success: false, message: 'Failed to add payment' });
  }
};

// Update delivery tracking
exports.updateDeliveryTracking = async (req, res) => {
  try {
    const { trackingNumber, carrier, estimatedDelivery } = req.body;
    const order = await PurchaseOrder.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Purchase order not found' });
    }

    order.deliveryTracking = {
      trackingNumber,
      carrier,
      estimatedDelivery: estimatedDelivery ? new Date(estimatedDelivery) : null,
      actualDelivery: order.deliveryTracking?.actualDelivery
    };

    await order.save();

    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error('Error updating delivery tracking:', error);
    res.status(500).json({ success: false, message: 'Failed to update delivery tracking' });
  }
};

// Delete purchase order
exports.deletePurchaseOrder = async (req, res) => {
  try {
    const order = await PurchaseOrder.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Purchase order not found' });
    }

    res.status(200).json({ success: true, message: 'Purchase order deleted' });
  } catch (error) {
    console.error('Error deleting purchase order:', error);
    res.status(500).json({ success: false, message: 'Failed to delete purchase order' });
  }
};

// Get purchase order statistics
exports.getPOStatistics = async (req, res) => {
  try {
    const today = new Date();
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

    const allOrders = await PurchaseOrder.find().lean();
    
    const stats = {
      totalOrders: allOrders.length,
      totalValue: allOrders.reduce((sum, po) => sum + (po.totalAmount || 0), 0),
      pendingOrders: allOrders.filter(po => ['Draft', 'Sent', 'Acknowledged'].includes(po.status)).length,
      receivedOrders: allOrders.filter(po => ['Partially Received', 'Fully Received'].includes(po.status)).length,
      pendingPayment: allOrders
        .filter(po => po.paymentStatus === 'Pending' || po.paymentStatus === 'Partial')
        .reduce((sum, po) => sum + (po.balanceAmount || po.totalAmount || 0), 0),
      recentOrders: allOrders
        .filter(po => po.createdDate && new Date(po.createdDate) >= thirtyDaysAgo)
        .length
    };

    res.status(200).json({ success: true, stats });
  } catch (error) {
    console.error('Error getting PO statistics:', error);
    res.status(500).json({ success: false, message: 'Failed to get statistics', error: error.message });
  }
};
