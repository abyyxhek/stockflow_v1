const Razorpay = require('razorpay');
const crypto = require('crypto');

// Get Razorpay credentials from environment
const getRazorpayCredentials = () => {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  
  if (!keyId || !keySecret) {
    throw new Error('Razorpay credentials not configured. Please set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env');
  }
  return { keyId, keySecret };
};

// Initialize Razorpay with credentials
let razorpay;
try {
  const { keyId, keySecret } = getRazorpayCredentials();
  razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
} catch (err) {
  console.error('WARNING: Razorpay not configured - payment features will be disabled');
  console.error(err.message);
}

// @desc    Create a Razorpay order for payment
// @route   POST /api/payment/create-order
// @access  Private (Customer)
exports.createOrder = async (req, res) => {
  try {
    // Check if Razorpay is configured
    if (!razorpay) {
      return res.status(503).json({ error: 'Payment service not configured' });
    }
    
    const { amount, currency = 'INR', receipt } = req.body;

    // Validate amount
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Invalid amount' });
    }

    // Amount should be in paise (multiply by 100)
    const amountInPaise = Math.round(amount * 100);

    const options = {
      amount: amountInPaise,
      currency,
      receipt: receipt || `order_${Date.now()}`,
      payment_capture: 1, // Auto-capture payment
      notes: {
        customerId: req.user?.id || 'guest',
        type: 'order_payment'
      }
    };

    const order = await razorpay.orders.create(options);

    res.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: razorpay ? process.env.RAZORPAY_KEY_ID : null
    });
  } catch (error) {
    console.error('Razorpay order creation error:', error);
    res.status(500).json({ 
      error: 'Failed to create payment order',
      details: error.message 
    });
  }
};

// @desc    Verify payment signature
// @route   POST /api/payment/verify
// @access  Private (Customer)
exports.verifyPayment = async (req, res) => {
  try {
    // Check if Razorpay is configured
    if (!razorpay) {
      return res.status(503).json({ error: 'Payment service not configured' });
    }
    
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    
    // Get secret key safely
    const { keySecret } = getRazorpayCredentials();
    
    // Verify signature
    const sign = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac('sha256', keySecret)
      .update(sign)
      .digest('hex');

    if (razorpay_signature === expectedSign) {
      // Payment verified successfully
      res.json({
        success: true,
        verified: true,
        message: 'Payment verified successfully'
      });
    } else {
      res.status(400).json({
        success: false,
        verified: false,
        message: 'Invalid signature'
      });
    }
  } catch (error) {
    console.error('Payment verification error:', error);
    res.status(500).json({ 
      error: 'Payment verification failed',
      details: error.message 
    });
  }
};

// @desc    Get payment details
// @route   GET /api/payment/:paymentId
// @access  Private (Customer)
exports.getPaymentDetails = async (req, res) => {
  try {
    const { paymentId } = req.params;
    
    const payment = await razorpay.payments.fetch(paymentId);
    
    res.json({
      success: true,
      payment: {
        id: payment.id,
        amount: payment.amount / 100, // Convert from paise
        currency: payment.currency,
        status: payment.status,
        method: payment.method,
        cardLast4: payment.card?.last4,
        upiId: payment.upi?.vpa,
        createdAt: payment.created_at
      }
    });
  } catch (error) {
    console.error('Payment fetch error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch payment details',
      details: error.message 
    });
  }
};

// @desc    Refund a payment
// @route   POST /api/payment/refund
// @access  Private (Admin)
exports.refundPayment = async (req, res) => {
  try {
    const { paymentId, amount, speed = 'normal' } = req.body;

    if (!paymentId) {
      return res.status(400).json({ error: 'Payment ID is required' });
    }

    const refundOptions = {
      payment_id: paymentId,
      amount: amount ? Math.round(amount * 100) : undefined, // Amount in paise (optional - full refund if not specified)
      speed: speed // 'normal' or 'optimum'
    };

    const refund = await razorpay.refunds.create(refundOptions);

    res.json({
      success: true,
      refund: {
        id: refund.id,
        paymentId: refund.payment_id,
        amount: refund.amount / 100,
        status: refund.status,
        createdAt: refund.created_at
      }
    });
  } catch (error) {
    console.error('Refund error:', error);
    res.status(500).json({ 
      error: 'Refund failed',
      details: error.message 
    });
  }
};
