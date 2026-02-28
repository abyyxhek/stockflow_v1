# Stock Management System - Feature Implementation Plan

## System Overview

**Current Stack:**
- **Backend:** Node.js/Express with MongoDB (Mongoose)
- **Frontend:** React with Vite, Recharts, Lucide React
- **Authentication:** JWT-based with role-based access (Admin, Manager, Storekeeper)

**Existing Features:**
- User authentication (login/register) with role-based access
- Product management (CRUD operations)
- Supplier management
- User management (Admin only)
- Stock movement tracking (In/Out)
- Reports generation
- Profile management with notifications tab
- CSV export functionality

---

## Feature Priority Ranking

| Priority | Feature | Complexity | Business Value | Dependencies |
|----------|---------|------------|----------------|--------------|
| **P1** | Low Stock Alerts & Notifications | Low | High | None |
| **P2** | Categories Management | Low | Medium | None |
| **P3** | Dashboard Analytics Enhancement | Medium | High | Existing charts |
| **P4** | Audit Log | Medium | High | None |
| **P5** | Barcode/QR Code Generation | Low | Medium | None |
| **P6** | Purchase Orders | Medium | High | Suppliers |
| **P7** | Data Backup/Restore | Medium | Medium | None |
| **P8** | Multi-warehouse Support | High | Medium | Products |
| **P9** | Batch/Lot Tracking | Medium | Medium | Products |
| **P10** | Expiry Date Tracking | Medium | Medium | Products |

---

## Feature Details

### P1: Low Stock Alerts & Notifications

**Description:**
Automatic notifications when product quantities fall below a defined threshold. Real-time alerts in the UI and optional email notifications.

**Database Schema Changes:**
```javascript
// New: AlertThreshold Model
const AlertThresholdSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }, // null = global threshold
  threshold: { type: Number, required: true },
  isActive: { type: Boolean, default: true },
  notifyEmail: { type: Boolean, default: false }
});

// New: Notification Model
const NotificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['low_stock', 'expiry', 'order_status', 'system'], required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  isRead: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

// Updated: Product Model - add minStockLevel field
ProductSchema.add({
  minStockLevel: { type: Number, default: 10 }
});
```

**API Endpoints:**
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/alerts/thresholds` | Get user's alert thresholds | All |
| POST | `/api/alerts/thresholds` | Create alert threshold | Admin, Manager |
| PUT | `/api/alerts/thresholds/:id` | Update threshold | Admin, Manager |
| DELETE | `/api/alerts/thresholds/:id` | Delete threshold | Admin, Manager |
| GET | `/api/alerts/notifications` | Get user notifications | All |
| PUT | `/api/alerts/notifications/:id/read` | Mark notification as read | All |
| PUT | `/api/alerts/notifications/read-all` | Mark all notifications as read | All |
| GET | `/api/alerts/low-stock` | Get all low stock products | Admin, Manager |

**Frontend Components:**
- `NotificationsPanel.jsx` - Dropdown in sidebar showing recent alerts
- `AlertSettings.jsx` - Page to configure alert thresholds
- `LowStockBadge.jsx` - Visual indicator on product cards
- `ToastNotification.jsx` - Real-time toast notifications

---

### P2: Categories Management

**Description:**
Full CRUD operations for product categories with hierarchical support and color coding.

**Database Schema:**
```javascript
const CategorySchema = new mongoose.Schema({
  categoryId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: { type: String },
  parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' }, // For hierarchy
  color: { type: String, default: '#4f46e5' }, // UI color coding
  icon: { type: String }, // Icon class/name
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});
```

**API Endpoints:**
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/categories` | Get all categories | All |
| GET | `/api/categories/:id` | Get single category | All |
| POST | `/api/categories` | Create category | Admin, Manager |
| PUT | `/api/categories/:id` | Update category | Admin, Manager |
| DELETE | `/api/categories/:id` | Delete category | Admin |

**Frontend Components:**
- `CategoriesPage.jsx` - Main categories management page
- `CategoryTree.jsx` - Hierarchical view of categories
- `CategoryForm.jsx` - Add/edit category modal

---

### P3: Dashboard Analytics Enhancement

**Description:**
Enhanced analytics with real-time charts, trend analysis, and predictive insights.

**New API Endpoints:**
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/analytics/dashboard` | Dashboard summary data | Admin, Manager |
| GET | `/api/analytics/top-products` | Top selling products | Admin, Manager |
| GET | `/api/analytics/stock-trends` | Stock movement trends | Admin, Manager |
| GET | `/api/analytics/category-distribution` | Category-wise inventory | Admin, Manager |
| GET | `/api/analytics/supplier-performance` | Supplier analysis | Admin, Manager |

**Frontend Components:**
- `EnhancedDashboard.jsx` - New dashboard with additional widgets
- `StockTrendChart.jsx` - Time-series stock movement chart
- `TopProductsWidget.jsx` - Top selling products bar chart
- `SupplierPerformanceChart.jsx` - Supplier metrics chart
- `ExpiringProductsWidget.jsx` - Products nearing expiry

---

### P4: Audit Log

**Description:**
Comprehensive tracking of all system activities for compliance and debugging.

**Database Schema:**
```javascript
const AuditLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  username: { type: String },
  action: { type: String, required: true }, // CREATE, UPDATE, DELETE, LOGIN, LOGOUT
  resource: { type: String, required: true }, // Product, User, Supplier, etc.
  resourceId: { type: String },
  previousValue: { type: mongoose.Schema.Types.Mixed },
  newValue: { type: mongoose.Schema.Types.Mixed },
  ipAddress: { type: String },
  userAgent: { type: String },
  timestamp: { type: Date, default: Date.now }
});

// Create indexes for efficient querying
AuditLogSchema.index({ timestamp: -1 });
AuditLogSchema.index({ userId: 1, timestamp: -1 });
AuditLogSchema.index({ resource: 1, timestamp: -1 });
```

**API Endpoints:**
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/audit-logs` | Get audit logs with filters | Admin only |
| GET | `/api/audit-logs/export` | Export audit logs to CSV | Admin only |
| GET | `/api/audit-logs/:id` | Get single audit log | Admin only |

**Frontend Components:**
- `AuditLogPage.jsx` - Audit log viewer
- `AuditLogFilters.jsx` - Filter controls (date, user, action, resource)
- `AuditLogDetail.jsx` - View detailed changes

---

### P5: Barcode/QR Code Generation

**Description:**
Generate and print barcode/QR code labels for products.

**Database Schema Changes:**
```javascript
ProductSchema.add({
  barcode: { type: String, unique: true, sparse: true },
  qrCode: { type: String }, // QR code data URL
  sku: { type: String } // Stock Keeping Unit
});
```

**API Endpoints:**
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/products/:id/barcode` | Generate barcode image | All |
| GET | `/api/products/:id/qrcode` | Generate QR code image | All |
| POST | `/api/products/barcode/batch` | Batch barcode generation | Admin, Manager |
| GET | `/api/products/barcode/print` | Print barcode labels | Admin, Manager |

**Frontend Components:**
- `BarcodeGenerator.jsx` - Generate barcodes for products
- `QRCodeGenerator.jsx` - Generate QR codes
- `PrintLabelsModal.jsx` - Print label configuration

---

### P6: Purchase Orders

**Description:**
Create and track purchase orders for restocking inventory.

**Database Schema:**
```javascript
const PurchaseOrderSchema = new mongoose.Schema({
  poNumber: { type: String, required: true, unique: true },
  supplierId: { type: mongoose.Schema.Types.ObjectId, ref: 'Supplier', required: true },
  status: { type: String, enum: ['draft', 'pending', 'approved', 'ordered', 'received', 'cancelled'], default: 'draft' },
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    productName: { type: String },
    quantity: { type: Number, required: true },
    unitPrice: { type: Number, required: true },
    total: { type: Number }
  }],
  subtotal: { type: Number },
  tax: { type: Number },
  total: { type: Number },
  expectedDeliveryDate: { type: Date },
  notes: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date }
});
```

**API Endpoints:**
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/purchase-orders` | Get all POs | Admin, Manager |
| GET | `/api/purchase-orders/:id` | Get single PO | Admin, Manager |
| POST | `/api/purchase-orders` | Create PO | Admin, Manager |
| PUT | `/api/purchase-orders/:id` | Update PO | Admin, Manager |
| PUT | `/api/purchase-orders/:id/status` | Update PO status | Admin, Manager |
| POST | `/api/purchase-orders/:id/receive` | Receive items | Admin, Manager, Storekeeper |
| DELETE | `/api/purchase-orders/:id` | Delete PO | Admin |

**Frontend Components:**
- `PurchaseOrdersPage.jsx` - PO list and management
- `PurchaseOrderForm.jsx` - Create/edit PO
- `PurchaseOrderDetail.jsx` - View PO details
- `ReceiveItemsModal.jsx` - Receive items from PO

---

### P7: Data Backup/Restore

**Description:**
Export and import database backups for data protection.

**API Endpoints:**
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/backup/export` | Create database backup | Admin only |
| POST | `/api/backup/import` | Restore from backup | Admin only |
| GET | `/api/backup/list` | List available backups | Admin only |
| GET | `/api/backup/download/:filename` | Download backup file | Admin only |
| DELETE | `/api/backup/:filename` | Delete backup file | Admin only |

**Frontend Components:**
- `BackupRestorePage.jsx` - Backup management UI
- `BackupHistory.jsx` - List of available backups

---

### P8: Multi-warehouse Support

**Description:**
Support for multiple warehouse locations with stock allocation.

**Database Schema:**
```javascript
const WarehouseSchema = new mongoose.Schema({
  warehouseId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  address: { type: String },
  city: { type: String },
  state: { type: String },
  country: { type: String },
  phone: { type: String },
  email: { type: String },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

// Updated: Product Model - add warehouse support
ProductSchema.add({
  warehouseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Warehouse' } // Primary warehouse
});

// New: Inventory Model - per-warehouse stock
const InventorySchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  warehouseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Warehouse', required: true },
  quantity: { type: Number, default: 0 },
  reservedQuantity: { type: Number, default: 0 },
  lastUpdated: { type: Date, default: Date.now }
});
```

**API Endpoints:**
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/warehouses` | Get all warehouses | Admin, Manager |
| POST | `/api/warehouses` | Create warehouse | Admin |
| PUT | `/api/warehouses/:id` | Update warehouse | Admin |
| DELETE | `/api/warehouses/:id` | Delete warehouse | Admin |
| GET | `/api/inventory/warehouse/:id` | Get warehouse inventory | Admin, Manager, Storekeeper |
| POST | `/api/inventory/transfer` | Transfer stock between warehouses | Admin, Manager |

**Frontend Components:**
- `WarehousesPage.jsx` - Warehouse management
- `InventoryByWarehouse.jsx` - View inventory per warehouse
- `StockTransferModal.jsx` - Transfer stock between warehouses

---

### P9: Batch/Lot Tracking

**Description:**
Track products by batch numbers for better traceability.

**Database Schema Changes:**
```javascript
// New: Batch Model
const BatchSchema = new mongoose.Schema({
  batchNumber: { type: String, required: true, unique: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  warehouseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Warehouse' },
  quantity: { type: Number, required: true },
  manufacturingDate: { type: Date },
  expiryDate: { type: Date },
  supplierId: { type: mongoose.Schema.Types.ObjectId, ref: 'Supplier' },
  notes: { type: String },
  status: { type: String, enum: ['active', 'consumed', 'expired', 'quarantine'], default: 'active' },
  createdAt: { type: Date, default: Date.now }
});

// Updated: Movement Model - add batch tracking
MovementSchema.add({
  batchNumber: { type: String }
});
```

**API Endpoints:**
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/batches` | Get all batches | Admin, Manager |
| GET | `/api/batches/:id` | Get single batch | Admin, Manager |
| POST | `/api/batches` | Create batch | Admin, Manager |
| PUT | `/api/batches/:id` | Update batch | Admin, Manager |
| GET | `/api/batches/product/:productId` | Get batches for product | Admin, Manager, Storekeeper |

**Frontend Components:**
- `BatchesPage.jsx` - Batch management
- `BatchForm.jsx` - Add/edit batch
- `BatchTracking.jsx` - Track batch movements

---

### P10: Expiry Date Tracking

**Description:**
Track and alert on products nearing expiration.

**Database Schema Changes:**
```javascript
// Updated: Product Model
ProductSchema.add({
  expiryTracking: { type: Boolean, default: false },
  expiryDate: { type: Date },
  batchNumber: { type: String }
});

// New: ExpiryAlert Model
const ExpiryAlertSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  batchNumber: { type: String },
 Date: { type: Date, required: true },
  expiry daysUntilExpiry: { type: Number, required: true },
  alertLevel: { type: String, enum: ['warning', 'critical', 'expired'], required: true },
  isNotified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});
```

**API Endpoints:**
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/products/expiring` | Get products nearing expiry | Admin, Manager |
| GET | `/api/products/expired` | Get expired products | Admin, Manager |
| GET | `/api/alerts/expiry` | Get expiry alerts | Admin, Manager |
| POST | `/api/products/:id/set-expiry` | Set product expiry date | Admin, Manager |

**Frontend Components:**
- `ExpiryAlertsPage.jsx` - View and manage expiry alerts
- `ExpiringProductsWidget.jsx` - Dashboard widget
- `ExpiryReport.jsx` - Report of expiring items

---

## Implementation Roadmap

### Phase 1: Foundation (P1, P2)
**Timeline: Week 1-2**

1. **Low Stock Alerts & Notifications**
   - Create AlertThreshold and Notification models
   - Implement notification API endpoints
   - Add notification bell in sidebar
   - Create toast notification system
   - Update Product model with minStockLevel

2. **Categories Management**
   - Create Category model
   - Implement category CRUD API
   - Create Categories management page
   - Update Products page to use categories

### Phase 2: Analytics & Tracking (P3, P4, P10)
**Timeline: Week 3-4**

3. **Dashboard Analytics Enhancement**
   - Add new analytics API endpoints
   - Create enhanced dashboard with more charts
   - Add top products widget
   - Add supplier performance metrics

4. **Audit Log**
   - Create AuditLog model
   - Add middleware to log all actions
   - Create audit log viewer
   - Add export functionality

5. **Expiry Date Tracking**
   - Update Product model
   - Create ExpiryAlert model
   - Implement expiry alerts
   - Add expiry widgets to dashboard

### Phase 3: Operations (P5, P6)
**Timeline: Week 5-6**

6. **Barcode/QR Code Generation**
   - Add barcode/QR fields to Product model
   - Implement barcode generation API
   - Create barcode generator component
   - Add print label functionality

7. **Purchase Orders**
   - Create PurchaseOrder model
   - Implement PO CRUD API
   - Create Purchase Orders management page
   - Add receive items functionality

### Phase 4: Advanced Features (P7, P8, P9)
**Timeline: Week 7-8**

8. **Data Backup/Restore**
   - Implement backup API endpoints
   - Create backup management UI
   - Add restore functionality

9. **Multi-warehouse Support**
   - Create Warehouse model
   - Create Inventory model
   - Implement warehouse CRUD API
   - Add warehouse management page
   - Implement stock transfers

10. **Batch/Lot Tracking**
    - Create Batch model
    - Implement batch CRUD API
    - Create batch management page
    - Integrate with stock movements

---

## Dependencies & Required Packages

### Backend Dependencies
```json
{
  "qrcode": "^1.5.3",
  "bwip-js": "^4.1.0",
  "node-cron": "^3.0.3",
  "nodemailer": "^6.9.4",
  "mongoose-autopopulate": "^1.1.0"
}
```

### Frontend Dependencies
```json
{
  "react-hot-toast": "^2.4.1",
  "react-qr-code": "^2.0.12",
  "react-barcode": "^1.4.6",
  "date-fns": "^2.30.0"
}
```

---

## System Architecture Diagram

```mermaid
graph TB
    subgraph Frontend React
        UI[UI Components]
        Pages[Pages]
        Context[Context Providers]
    end
    
    subgraph Backend Express
        Routes[API Routes]
        Controllers[Controllers]
        Models[MongoDB Models]
        Middleware[Middleware]
    end
    
    subgraph External Services
        Email[Email Service]
        Backup[Backup Storage]
    end
    
    UI --> Pages
    Pages --> Context
    Context --> Routes
    Routes --> Controllers
    Controllers --> Models
    Controllers --> Middleware
    
    Middleware --> Email
    Controllers --> Backup
```

---

## Data Flow: Low Stock Alert

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Database
    
    User->>Frontend: Update Product Stock
    Frontend->>Backend: PUT /api/products/:id
    Backend->>Database: Update Product
    Database-->>Backend: Updated Product
    Backend->>Backend: Check minStockLevel
    alt Below Threshold
        Backend->>Database: Create Notification
        Backend->>Database: Create AlertThreshold check
        Backend-->>Frontend: Response + Alert
        Frontend->>Frontend: Show Toast Notification
        Frontend->>Frontend: Update Notification Bell
    else Above Threshold
        Backend-->>Frontend: Response
    end
```

---

## Next Steps

1. **Review this plan** and provide feedback
2. **Prioritize features** based on business needs
3. **Start with Phase 1** (Low Stock Alerts & Categories)
4. **Set up development environment** for new features

Would you like me to:
1. Start implementing the **Low Stock Alerts** feature first?
2. Create detailed implementation files for any specific feature?
3. Adjust the priority or timeline for any feature?
