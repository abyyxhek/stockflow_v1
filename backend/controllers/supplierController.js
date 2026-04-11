const Supplier = require('../models/Supplier');
const PurchaseOrder = require('../models/PurchaseOrder');

// Get all suppliers
exports.getSuppliers = async (req, res) => {
    try {
        const suppliers = await Supplier.find().sort({ createdAt: -1 });
        res.json(suppliers);
    } catch (err) {
        res.status(500).json({ msg: "Server Error fetching suppliers" });
    }
};

// Get single supplier with performance metrics
exports.getSupplier = async (req, res) => {
    try {
        const supplier = await Supplier.findById(req.params.id);
        if (!supplier) {
            return res.status(404).json({ msg: "Supplier not found" });
        }

        // Get purchase order statistics for this supplier
        const purchaseOrders = await PurchaseOrder.find({ supplierId: supplier._id });
        
        const totalOrders = purchaseOrders.length;
        const totalValue = purchaseOrders.reduce((sum, po) => sum + (po.totalAmount || 0), 0);
        const completedOrders = purchaseOrders.filter(po => po.status === 'Fully Received').length;
        const pendingOrders = purchaseOrders.filter(po => ['Draft', 'Sent', 'Acknowledged'].includes(po.status)).length;
        
        // Calculate on-time delivery rate
        const deliveredOrders = purchaseOrders.filter(po => po.status === 'Fully Received' && po.deliveryTracking?.actualDelivery);
        const onTimeDeliveries = deliveredOrders.filter(po => {
            if (!po.expectedDeliveryDate || !po.deliveryTracking?.actualDelivery) return false;
            return new Date(po.deliveryTracking.actualDelivery) <= new Date(po.expectedDeliveryDate);
        }).length;
        const onTimeRate = deliveredOrders.length > 0 ? (onTimeDeliveries / deliveredOrders.length) * 100 : 0;

        const performanceMetrics = {
            totalOrders,
            totalValue,
            completedOrders,
            pendingOrders,
            onTimeDeliveryRate: onTimeRate.toFixed(1),
            averageOrderValue: totalOrders > 0 ? (totalValue / totalOrders).toFixed(2) : 0
        };

        res.json({ supplier, performanceMetrics });
    } catch (err) {
        res.status(500).json({ msg: "Server Error fetching supplier" });
    }
};

// Add new supplier
exports.addSupplier = async (req, res) => {
    try {
        const { name, contactPerson, phone, email, address, gstNumber, paymentTerms } = req.body;
        
        // Generate unique supplierId if not provided
        let supplierId = 'SUP' + Date.now().toString().slice(-6);
        
        // Check for duplicate and generate new one if needed
        let existingSupplier = await Supplier.findOne({ supplierId });
        while (existingSupplier) {
            supplierId = 'SUP' + Date.now().toString().slice(-6) + Math.floor(Math.random() * 100);
            existingSupplier = await Supplier.findOne({ supplierId });
        }
        
        const newSupplier = new Supplier({
            supplierId,
            name,
            contactPerson,
            phone,
            email,
            address,
            gstNumber,
            paymentTerms
        });
        
        await newSupplier.save();
        res.status(201).json({ msg: "Supplier added successfully", supplier: newSupplier });
    } catch (err) {
        res.status(400).json({ msg: "Error adding supplier. Check for duplicate ID.", error: err.message });
    }
};

// Update supplier
exports.updateSupplier = async (req, res) => {
    try {
        const supplier = await Supplier.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        
        if (!supplier) {
            return res.status(404).json({ msg: "Supplier not found" });
        }
        
        res.json({ msg: "Supplier updated successfully", supplier });
    } catch (err) {
        res.status(400).json({ msg: "Error updating supplier", error: err.message });
    }
};

// Delete supplier
exports.deleteSupplier = async (req, res) => {
    try {
        const supplier = await Supplier.findByIdAndDelete(req.params.id);
        
        if (!supplier) {
            return res.status(404).json({ msg: "Supplier not found" });
        }
        
        res.json({ msg: "Supplier deleted successfully" });
    } catch (err) {
        res.status(500).json({ msg: "Error deleting supplier", error: err.message });
    }
};

// Get supplier performance summary
exports.getSupplierPerformance = async (req, res) => {
    try {
        const suppliers = await Supplier.find();
        const performanceData = [];

        for (const supplier of suppliers) {
            const purchaseOrders = await PurchaseOrder.find({ supplierId: supplier._id });
            
            const totalOrders = purchaseOrders.length;
            const totalValue = purchaseOrders.reduce((sum, po) => sum + (po.totalAmount || 0), 0);
            const completedOrders = purchaseOrders.filter(po => po.status === 'Fully Received').length;
            
            const deliveredOrders = purchaseOrders.filter(po => po.status === 'Fully Received' && po.deliveryTracking?.actualDelivery);
            const onTimeDeliveries = deliveredOrders.filter(po => {
                if (!po.expectedDeliveryDate || !po.deliveryTracking?.actualDelivery) return false;
                return new Date(po.deliveryTracking.actualDelivery) <= new Date(po.expectedDeliveryDate);
            }).length;
            const onTimeRate = deliveredOrders.length > 0 ? (onTimeDeliveries / deliveredOrders.length) * 100 : 0;

            performanceData.push({
                supplierId: supplier._id,
                supplierName: supplier.name,
                supplierIdCode: supplier.supplierId,
                totalOrders,
                totalValue,
                completedOrders,
                onTimeDeliveryRate: onTimeRate.toFixed(1),
                lastOrderDate: purchaseOrders.length > 0 ? purchaseOrders[0].createdDate : null
            });
        }

        res.json(performanceData);
    } catch (err) {
        res.status(500).json({ msg: "Server Error fetching supplier performance", error: err.message });
    }
};
