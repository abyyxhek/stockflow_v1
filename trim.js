const fs = require('fs');
const file = 'C:\\Users\\ASUS\\OneDrive\\Desktop\\abishek\\stock_management_system\\StockFlow_Project_Report_FINAL.md';
const lines = fs.readFileSync(file, 'utf8').split('\n');
const out = [];
let skip = false;

for (let i = 0; i < lines.length; i++) {
   let line = lines[i];
   
   if (!skip && line.includes('<h2>2.3 SPECIFIC REQUIREMENTS</h2>')) {
     out.push(line);
     out.push('\nThe system encompasses several functional modules including User Authentication (Registration, Login, RBAC), Product Management (CRUD operations, low-stock alerts), Order Management (Cart, Checkout, Status tracking), Purchase Orders (Supplier selection, receiving, payments), and Reports (Inventory valuation). Non-functional requirements dictate a maximum API response time of 500ms, JWT-based security with password hashing, and a responsive frontend accessible across all modern browsers.\n');
     skip = true;
   } else if (skip && line.includes('<h2>2.4 USE CASE DIAGRAMS</h2>')) {
     skip = false;
   } 
   
   else if (!skip && line.includes('<h2>3.4 RESTFUL API DESIGN</h2>')) {
     out.push(line);
     out.push('\nThe system exposes a comprehensive suite of RESTful APIs to facilitate communication between the frontend and backend. These endpoints are logically grouped into routes such as `/api/auth` for authentication, `/api/products` for stock management, `/api/orders` for customer workflows, and `/api/purchase-orders` for supplier procurement. All protected routes require a valid JWT token passed in the Authorization header. Rate limiting is applied globally to prevent abuse.\n');
     skip = true;
   } else if (skip && line.includes('<h2>3.5 MONGODB COLLECTION SCHEMA')) {
     skip = false;
   }
   
   if (!skip && line.includes('<h2>3.5 MONGODB COLLECTION SCHEMA')) {
     out.push('<h2>3.5 MONGODB COLLECTION SCHEMA</h2>');
     out.push('\nThe database is architected using MongoDB collections to store schema-flexible documents. Key collections include **Users** (credentials, roles), **Products** (inventory levels, price, category), **Orders** (customer checkout details, status), **PurchaseOrders** (supplier transactions), and **Movements** (audit logs). Relational integrity is maintained at the application tier using Mongoose `ObjectId` references.\n');
     skip = true;
   } else if (skip && line.includes('<h2>3.6 TECHNOLOGY STACK SUMMARY</h2>')) {
     skip = false;
   }
   
   else if (!skip && line.includes('<h2>4.3 TASK BREAKDOWN')) {
     out.push('<h2>4.3 TASK BREAKDOWN AND SPRINT SCHEDULE</h2>');
     out.push('\nThe project tasks were divided across the 4 team members over a 9-sprint cycle. Development responsibilities were split into Database/Backend API construction, Frontend React component development, UI/UX design, and System Integration testing. Key milestones included the completion of the Authentication module in Sprint 2, Product/Stock Management in Sprints 3-4, and the robust Purchase Order workflows in Sprints 5-6.\n');
     skip = true;
   } else if (skip && line.includes('<h2>4.6 RISK MANAGEMENT</h2>')) {
     skip = false;
   }
   
   else if (!skip && line.includes('<h2>6.3 TEST CASES</h2>')) {
     out.push(line);
     out.push('\nA comprehensive suite of test cases was executed. Below is a summarized subset of the critical test scenarios validated during the testing phase:\n');
     out.push('| TC ID | Scenario | Expected Output | Result |');
     out.push('|:-----:|:---------|:----------------|:------:|');
     out.push('| TC-01 | Admin login with valid credentials | 200 OK, JWT returned | Pass |');
     out.push('| TC-02 | Add product without required fields | 400 Bad Request | Pass |');
     out.push('| TC-03 | Customer places order | Stock decremented successfully | Pass |');
     out.push('| TC-04 | Access protected route without token | 401 Unauthorized | Pass |');
     out.push('| TC-05 | Manager generates inventory report | PDF exported successfully | Pass |\n');
     skip = true;
   } else if (skip && line.includes('<h2>6.5 UNIT TESTING</h2>')) {
     skip = false;
   }
   
   else if (!skip && line.includes('<h1 align="center">APPENDICES</h1>')) {
     skip = true;
   } else if (skip && line.includes('<h1 align="center">REFERENCES / BIBLIOGRAPHY</h1>')) {
     skip = false;
   }
   
   if (!skip) {
     out.push(line);
   }
}

fs.writeFileSync('C:\\Users\\ASUS\\OneDrive\\Desktop\\abishek\\stock_management_system\\StockFlow_Project_Report_SHORT.md', out.join('\n'));
console.log('Successfully trimmed! Final lines: ' + out.length);
