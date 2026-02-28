const express = require('express');
const router = express.Router();
const alertController = require('../controllers/alertController');
const auth = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// Root route - returns notifications (for frontend compatibility)
router.get('/', alertController.getNotifications);

// Alert Threshold Routes
router.get('/thresholds', alertController.getThresholds);
router.post('/thresholds', alertController.createThreshold);
router.put('/thresholds/:id', alertController.updateThreshold);
router.delete('/thresholds/:id', alertController.deleteThreshold);

// Notification Routes
router.get('/notifications', alertController.getNotifications);
router.get('/notifications/unread-count', alertController.getUnreadCount);
router.put('/notifications/:id/read', alertController.markAsRead);
router.put('/notifications/read-all', alertController.markAllAsRead);
router.delete('/notifications/:id', alertController.deleteNotification);

// Low Stock Routes
router.get('/low-stock', alertController.getLowStockProducts);

// Expiring Products Routes
router.get('/expiring', alertController.getExpiringProducts);

module.exports = router;
