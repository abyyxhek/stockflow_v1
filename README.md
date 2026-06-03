# Stock Management System

A full-stack inventory management system with React frontend and Node.js/Express backend.

## Features

- **User Authentication** - Login, Register, Password Reset (JWT-based)
- **Product Management** - Add, edit, delete products with categories
- **Stock Movement Tracking** - Track stock in/out movements
- **Order Management** - Process and manage customer orders
- **Supplier Management** - Manage supplier information
- **Category Management** - Organize products by categories
- **Reports & Analytics** - Generate reports and export data
- **Customer Portal** - Customer registration and order tracking
- **Alert System** - Low stock alerts and notifications
- **Cart Functionality** - Shopping cart for customers
- **Admin Dashboard** - Overview of system metrics

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- bcryptjs

### Frontend
- React 18
- Vite
- React Router
- Context API (Auth, Cart, Notifications)
- CSS Modules

## Project Structure

```
stock_management_system/
├── backend/
│   ├── config/         # Database configuration
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Auth middleware
│   ├── models/         # Mongoose models
│   ├── routes/        # API routes
│   ├── scripts/       # Utility scripts
│   └── server.js      # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable components
│   │   ├── context/    # React contexts
│   │   ├── pages/      # Page components
│   │   └── utils/      # Utility functions
│   └── index.html
├── plans/              # Feature planning documents
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/abyyxhek/Stock_Flow_version1.git
   cd stock_management_system
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

4. **Configure Environment**
   - Create `.env` file in backend directory
   - Add your MongoDB URI and JWT secret:
   ```
   MONGO_URI=mongodb://localhost:27017/stock_management
   JWT_SECRET=your_secret_key
   PORT=5000
   ```

5. **Run the Application**

   Backend:
   ```bash
   cd backend
   npm start
   ```

   Frontend:
   ```bash
   cd frontend
   npm run dev
   ```

6. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password/:token` - Reset password

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Orders
- `GET /api/orders` - Get all orders
- `POST /api/orders` - Create order
- `PUT /api/orders/:id` - Update order
- `DELETE /api/orders/:id` - Delete order

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Suppliers
- `GET /api/suppliers` - Get all suppliers
- `POST /api/suppliers` - Create supplier
- `PUT /api/suppliers/:id` - Update supplier
- `DELETE /api/suppliers/:id` - Delete supplier

### Stock Movement
- `GET /api/movements` - Get all movements
- `POST /api/movements` - Create movement

### Reports
- `GET /api/reports` - Generate reports

## License

MIT
