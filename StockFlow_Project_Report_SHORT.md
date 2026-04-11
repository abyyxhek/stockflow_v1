

<div align="center">

<h3>STOCK FLOW: WEB BASED SOLUTION</h3>
<h3>FOR INVENTORY OPERATIONS</h3>

<br>

**A PROJECT REPORT**
Submitted by

<br>

**ABISHEK VS (MNR23CS001)**
**GOUTHAM KRISHNA K (MNR23CS018)**
**ANWAYA V (MNR23CS009)**
**ALEENA SEBASTIAN (MNR23CS006)**

<br>

to
the APJ Abdul Kalam Technological University in partial
fulfilment of requirements for the award of the degree

<br>

*Bachelor of Technology in*
*Computer Science and Engineering*

<br><br>

*(Insert College of Engineering Munnar Logo Here)*

<br><br>

Department of Computer Science and Engineering
College of Engineering Munnar
P.B. No. 45, County Hills, Munnar, Kerala - 685612
March 2026

</div>

<br><br><br>


---

<div style="page-break-after: always;"></div>

---



<br><br>




<br><br>


<h3>CERTIFICATE</h3>

<br>

This is to certify that the mini-project report entitled "STOCK FLOW: WEB BASED SOLUTION FOR INVENTORY OPERATIONS" submitted by Abishek vs(MNR23CS001), Goutham krishna k (MNR23CS018), Anwaya (MNR23CS009), and Aleenna sebastian  (MNR23CS006) is a bonafide record of the work carried out by them during the academic year [2025–2026] under our supervision and guidance, in partial fulfillment of the requirements for the award of the degree of Bachelor of Technology   in Computer Science and Engineering

The content embodied in this report has not been submitted to any other university or institution for the award of any other degree or diploma, to the best of our knowledge.

<br><br>

| | |
|:---|---:|
| **Internal Guide** | **Head of Department** |
| [Guide Name] | [HOD Name] |
| [Designation] | [Designation] |
| Date: ____________ | Date: ____________ |

<br><br>

**External Examiner**

Name: ________________________

Signature: ________________________

Date: ________________________

<br>

---

<div style="page-break-after: always;"></div>

---


<div style="page-break-after: always;"></div>

---

<h1 align="center">DECLARATION</h1>

---

<br>

We hereby declare that the project report entitled **"StockFlow — A Comprehensive Stock Management System"**, submitted for the partial fulfilment of the requirements for the award of the degree of Bachelor of Technology of **[University Name]**, is a bona fide work carried out by us under the supervision of **[Guide Name]**.

This submission represents our ideas in our own words, and where the ideas or words of others have been included, we have adequately and accurately cited and referenced the original sources.

We also declare that we have adhered to the ethics of academic honesty and integrity and have not misrepresented or fabricated any data, idea, fact, or source in our submission. We understand that any violation of the above will be a cause for disciplinary action by the Institute and/or the University and may also invite penal action from the concerned sources from whom proper permission has not been obtained or who have not been properly cited.

This report has not been previously submitted, in whole or in part, for the award of any degree, diploma, or similar title of any other University.

<br>

**[Student Name 1]** &nbsp; ([Roll No. 1])

**[Student Name 2]** &nbsp; ([Roll No. 2])

**[Student Name 3]** &nbsp; ([Roll No. 3])

**[Student Name 4]** &nbsp; ([Roll No. 4])

<br>

**Place:** [City Name] &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **Date:** [Date]

<br>

---

<h1 align="center">ACKNOWLEDGEMENT</h1>

---

<br>

We would like to express our sincere gratitude to all those who have contributed, directly or indirectly, to the successful completion of this mini-project titled **"StockFlow — A Comprehensive Stock Management System."**

First and foremost, we extend our heartfelt thanks to our esteemed project guide, **Prof. [Guide Name]**, **[Designation]**, **[Department Name]**, for their invaluable guidance, continuous encouragement, and constructive criticism throughout the development of this project. Their insightful suggestions and meticulous attention to detail were instrumental in shaping the direction and quality of this work. Without their unwavering support, this project would not have been possible.

We are profoundly grateful to **Dr. [HOD Name]**, the Head of the Department of **[Computer Science and Engineering / Information Technology]**, for providing us with the necessary departmental resources, laboratory infrastructure, and an intellectually stimulating academic environment that was conducive to carrying out this project work.

We sincerely acknowledge the support and encouragement of our respected **Principal, Dr. [Principal Name]**, for fostering an atmosphere of innovation and academic excellence within the institution, and for granting us the institutional support required for the completion of this project.

We would also like to extend our gratitude to all the faculty members and laboratory staff of the department who generously shared their knowledge and expertise, and who were always willing to assist us whenever we encountered technical challenges during the development process.

Finally, we express our deepest appreciation to our families and friends for their unconditional love, moral support, patience, and constant motivation, which kept us focused and determined throughout the duration of this project.

<br>

**Place:** [City Name]

**Date:** [Date]

<br>

**[Student Name 1]** — [Roll No.]

**[Student Name 2]** — [Roll No.]

**[Student Name 3]** — [Roll No.]

**[Student Name 4]** — [Roll No.]

<br>

---

<div style="page-break-after: always;"></div>

---

<h1 align="center">ABSTRACT</h1>

---

<br>

**Project Title:** StockFlow — A Comprehensive Stock Management System

**Technology Stack:** MERN Stack (MongoDB, Express.js, React.js, Node.js)

**Team Members:** [Student Name 1], [Student Name 2], [Student Name 3], [Student Name 4]

**Guide:** Prof. [Guide Name]

<br>

<h3>Problem Statement</h3>

In the contemporary business landscape, efficient inventory and stock management has emerged as one of the most critical operational challenges faced by small-to-medium enterprises (SMEs) and retail organizations. Traditional stock management practices — often relying on manual record-keeping through physical ledgers, spreadsheets, and disconnected software tools — are inherently prone to a multitude of problems including human error in data entry, lack of real-time visibility into stock levels, delayed reorder decision-making, theft and shrinkage going undetected, poor supplier relationship management, and an inability to generate actionable analytical reports. These inefficiencies lead to tangible financial losses through overstocking (tying up capital in unsold inventory), understocking (losing revenue from stockouts and disgruntled customers), and operational delays that cascade through the entire supply chain. According to industry reports, inventory distortion — encompassing both overstocks and out-of-stocks — costs the global retail sector approximately $1.8 trillion annually. There exists a pressing need for a modern, integrated, web-based stock management solution that can address these challenges holistically, providing real-time data, automated alerts, role-based access, and comprehensive analytics within a single unified platform.

<h3>Solution Approach</h3>

**StockFlow** is a full-stack, web-based Stock Management System designed and developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js) to comprehensively address the aforementioned inventory management challenges. The system adopts a modular, microservice-oriented architecture with a clear separation of concerns between the client-side user interface and the server-side business logic. StockFlow provides a rich set of features including: (1) secure, JWT-based multi-role user authentication supporting Administrator, Manager, Staff, and Customer roles with granular access control; (2) full product lifecycle management with CRUD operations, categorization, and image handling; (3) real-time stock movement tracking for both inbound and outbound inventory flows; (4) a comprehensive purchase order management module with supplier integration, payment tracking, and delivery status monitoring; (5) a customer-facing sales and ordering portal with a shopping cart and checkout workflow; (6) configurable low-stock alert thresholds with real-time notification delivery; (7) supplier performance tracking and relationship management; (8) detailed reports and analytics with data export capabilities; and (9) a responsive, modern, and intuitive graphical user interface built with React and Vite for production-grade performance. The system employs industry best practices including RESTful API design, middleware-based request validation, rate limiting for API security, and environment-variable-based configuration management. The application is designed to be scalable, maintainable, and deployable on modern cloud platforms, making it a suitable solution for SMEs seeking to digitize and optimize their inventory operations.

<br>

---

<div style="page-break-after: always;"></div>

---

<h1 align="center">TABLE OF CONTENTS</h1>

---

<br>

| Section | Title | Page No. |
|:--------|:------|:--------:|
| | Top Cover | i |
| | Title Page | ii |
| | Certificate | iii |
| | Acknowledgement | iv |
| | Abstract | v |
| | Table of Contents | vi–viii |
| | List of Figures | ix |
| | List of Tables | x |
| **1** | **Introduction** | **1** |
| 1.1 | Overview | 1 |
| 1.2 | Review of Literature | 2 |
| 1.2.1 | Traditional Inventory Management Practices | 2 |
| 1.2.2 | Evolution of Digital Inventory Systems | 3 |
| 1.2.3 | Web-Based Inventory Management: The Modern Paradigm | 4 |
| 1.2.4 | Analysis of Existing Systems | 5 |
| 1.2.5 | The MERN Stack for Enterprise Web Applications | 6 |
| 1.3 | Identification of the Problem | 7 |
| 1.4 | Objectives of the Project | 8 |
| 1.5 | Scope of the Project | 9 |
| 1.6 | Organization of the Report | 10 |
| **2** | **Software Requirements Specification** | **11** |
| 2.1 | Introduction | 11 |
| 2.2 | Overall Description | 11 |
| 2.2.1 | Product Perspective | 11 |
| 2.2.2 | Product Functions | 12 |
| 2.2.3 | User Classes and Characteristics | 13 |
| 2.2.4 | Operating Environment | 14 |
| 2.2.5 | Design and Implementation Constraints | 14 |
| 2.2.6 | Assumptions and Dependencies | 15 |
| 2.3 | Specific Requirements | 15 |
| 2.3.1 | Functional Requirements | 15 |
| 2.3.2 | Non-Functional Requirements | 18 |
| 2.3.3 | External Interface Requirements | 19 |
| 2.4 | Use Case Diagrams | 20 |
| 2.5 | Use Case Descriptions | 21 |
| **3** | **System Design** | **23** |
| 3.1 | System Architecture | 23 |
| 3.1.1 | Three-Tier Client–Server Architecture | 23 |
| 3.1.2 | Component Interaction Diagram | 24 |
| 3.2 | Application Architecture | 25 |
| 3.2.1 | Frontend Architecture (React + Vite) | 25 |
| 3.2.2 | Backend Architecture (Node.js + Express.js) | 26 |
| 3.2.3 | Database Architecture (MongoDB) | 27 |
| 3.3 | GUI Mockup Descriptions | 28 |
| 3.3.1 | Login and Registration Screens | 28 |
| 3.3.2 | Admin Dashboard | 28 |
| 3.3.3 | Product Management Interface | 29 |
| 3.3.4 | Purchase Order Management | 29 |
| 3.3.5 | Sales and Billing Interface | 30 |
| 3.3.6 | Customer Portal | 30 |
| 3.4 | RESTful API Design | 31 |
| 3.4.1 | API Endpoint Catalogue | 31 |
| 3.4.2 | Request and Response Schemas | 33 |
| 3.4.3 | Authentication and Authorization Flow | 34 |
| 3.5 | MongoDB Collection Schema / NoSQL Document Design | 35 |
| 3.5.1 | User Collection | 35 |
| 3.5.2 | Product Collection | 36 |
| 3.5.3 | Order Collection | 36 |
| 3.5.4 | Supplier Collection | 37 |
| 3.5.5 | Purchase Order Collection | 37 |
| 3.5.6 | Movement, Category, Notification, and Alert Collections | 38 |
| 3.6 | Technology Stack Summary | 39 |
| **4** | **Project Planning** | **40** |
| 4.1 | Software Development Methodology: Agile (Scrum) | 40 |
| 4.2 | Module Identification and Description | 41 |
| 4.3 | Task Breakdown Structure | 42 |
| 4.4 | Resource Allocation | 43 |
| 4.5 | Time Schedule and Gantt Chart | 44 |
| 4.6 | Risk Management | 45 |
| **5** | **Development** | **46** |
| 5.1 | Coding Standards and Conventions | 46 |
| 5.1.1 | JavaScript / JSX Coding Standards | 46 |
| 5.1.2 | CSS Naming Conventions | 47 |
| 5.1.3 | API Naming Conventions | 47 |
| 5.2 | Development Environment Setup | 48 |
| 5.2.1 | Prerequisites and Tool Installation | 48 |
| 5.2.2 | Backend Setup | 49 |
| 5.2.3 | Frontend Setup | 50 |
| 5.2.4 | Database Configuration | 50 |
| 5.3 | Version Control Setup (Git & GitHub) | 51 |
| 5.3.1 | Repository Structure | 51 |
| 5.3.2 | Branching Strategy | 52 |
| 5.3.3 | Commit Message Conventions | 52 |
| 5.4 | Key Implementation Details | 53 |
| 5.4.1 | Authentication Middleware | 53 |
| 5.4.2 | State Management with React Context API | 54 |
| 5.4.3 | Rate Limiting and Security | 54 |
| **6** | **Software Testing** | **55** |
| 6.1 | Test Plan | 55 |
| 6.2 | Test Scenarios | 56 |
| 6.3 | Test Cases | 57 |
| 6.4 | Requirements Traceability Matrix | 60 |
| 6.5 | Unit Testing | 61 |
| 6.6 | Integration Testing | 62 |
| 6.7 | Functional Testing | 63 |
| 6.8 | Load / Performance Testing | 64 |
| 6.9 | Bug Reporting and Defect Tracking | 65 |
| **7** | **Deployment and Results** | **66** |
| 7.1 | Deployment Strategy | 66 |
| 7.1.1 | Frontend Deployment | 66 |
| 7.1.2 | Backend Deployment | 67 |
| 7.1.3 | Database Deployment | 68 |
| 7.2 | Test Run | 68 |
| 7.3 | Results and Screenshots | 69 |
| 7.4 | Future Enhancements | 73 |
| 7.5 | Conclusion | 74 |
| | **Appendices** | **75** |
| A | Source Code Excerpts | 75 |
| B | API Documentation | 78 |
| C | Environment Configuration Template | 80 |
| | **References / Bibliography** | **81** |

<br>

---

<div style="page-break-after: always;"></div>

---

<h1 align="center">LIST OF FIGURES</h1>

---

<br>

**Table: List of Figures**

| Figure No. | Figure Title | Page No. |
|:----------:|:-------------|:--------:|
| 1.1 | Global Inventory Distortion Cost Trend (2018–2025) | 3 |
| 1.2 | Comparison of Manual vs. Automated Inventory Systems | 5 |
| 2.1 | System Context Diagram — StockFlow | 11 |
| 2.2 | Use Case Diagram — Administrator | 20 |
| 2.3 | Use Case Diagram — Manager | 20 |
| 2.4 | Use Case Diagram — Customer | 21 |
| 3.1 | Three-Tier System Architecture of StockFlow | 23 |
| 3.2 | Component Interaction Diagram | 24 |
| 3.3 | Frontend Component Hierarchy (React) | 25 |
| 3.4 | Backend MVC Architecture (Express.js) | 26 |
| 3.5 | MongoDB Collections and Relationships (ER-style Diagram) | 27 |
| 3.6 | GUI Mockup — Login Screen | 28 |
| 3.7 | GUI Mockup — Admin Dashboard | 28 |
| 3.8 | GUI Mockup — Product Management | 29 |
| 3.9 | GUI Mockup — Purchase Order Module | 29 |
| 3.10 | GUI Mockup — Sales Billing Interface | 30 |
| 3.11 | GUI Mockup — Customer Portal | 30 |
| 3.12 | JWT Authentication Flow Diagram | 34 |
| 3.13 | Technology Stack Overview Diagram | 39 |
| 4.1 | Agile Scrum Sprint Cycle Diagram | 40 |
| 4.2 | Module Dependency Diagram | 41 |
| 4.3 | Work Breakdown Structure (WBS) | 42 |
| 4.4 | Gantt Chart — Project Timeline | 44 |
| 5.1 | Git Branching Strategy Diagram | 52 |
| 5.2 | Middleware Pipeline Flow | 53 |
| 5.3 | React Context Provider Hierarchy | 54 |
| 6.1 | Testing Pyramid — StockFlow | 55 |
| 6.2 | Requirements Traceability Matrix Visualization | 60 |
| 7.1 | Deployment Architecture Diagram | 66 |
| 7.2 | Screenshot — Login Page | 69 |
| 7.3 | Screenshot — Admin Dashboard | 69 |
| 7.4 | Screenshot — Product Management | 70 |
| 7.5 | Screenshot — Stock Movement Tracking | 70 |
| 7.6 | Screenshot — Purchase Order Module | 71 |
| 7.7 | Screenshot — Sales Billing | 71 |
| 7.8 | Screenshot — Reports and Analytics | 72 |
| 7.9 | Screenshot — Customer Portal | 72 |

<br>

---

<h1 align="center">LIST OF TABLES</h1>

---

<br>

**Table: List of Tables**

| Table No. | Table Title | Page No. |
|:---------:|:------------|:--------:|
| 1.1 | Comparative Analysis of Existing Inventory Management Systems | 5 |
| 2.1 | User Classes and Characteristics | 13 |
| 2.2 | Functional Requirements — User Authentication Module | 15 |
| 2.3 | Functional Requirements — Product Management Module | 16 |
| 2.4 | Functional Requirements — Order Management Module | 16 |
| 2.5 | Functional Requirements — Purchase Order Module | 17 |
| 2.6 | Functional Requirements — Supplier Management Module | 17 |
| 2.7 | Functional Requirements — Reports and Analytics Module | 18 |
| 2.8 | Non-Functional Requirements | 18 |
| 2.9 | Use Case Description — UC-01: User Login | 21 |
| 2.10 | Use Case Description — UC-02: Add Product | 22 |
| 2.11 | Use Case Description — UC-03: Place Order | 22 |
| 3.1 | RESTful API Endpoint Catalogue — Authentication | 31 |
| 3.2 | RESTful API Endpoint Catalogue — Products | 31 |
| 3.3 | RESTful API Endpoint Catalogue — Orders | 32 |
| 3.4 | RESTful API Endpoint Catalogue — Suppliers | 32 |
| 3.5 | RESTful API Endpoint Catalogue — Purchase Orders | 32 |
| 3.6 | RESTful API Endpoint Catalogue — Stock Movements | 33 |
| 3.7 | RESTful API Endpoint Catalogue — Categories, Alerts, and Reports | 33 |
| 3.8 | MongoDB Collection Schema — User | 35 |
| 3.9 | MongoDB Collection Schema — Product | 36 |
| 3.10 | MongoDB Collection Schema — Order | 36 |
| 3.11 | MongoDB Collection Schema — Supplier | 37 |
| 3.12 | MongoDB Collection Schema — PurchaseOrder | 37 |
| 3.13 | Technology Stack Summary | 39 |
| 4.1 | Sprint Planning Table | 40 |
| 4.2 | Module Description Table | 41 |
| 4.3 | Task Breakdown and Effort Estimation | 42 |
| 4.4 | Resource Allocation Matrix | 43 |
| 4.5 | Risk Assessment and Mitigation | 45 |
| 5.1 | Development Tools and Versions | 48 |
| 5.2 | npm Dependencies — Backend | 49 |
| 5.3 | npm Dependencies — Frontend | 50 |
| 6.1 | Test Scenarios Summary | 56 |
| 6.2 | Test Cases — User Authentication | 57 |
| 6.3 | Test Cases — Product Management | 58 |
| 6.4 | Test Cases — Order Processing | 58 |
| 6.5 | Test Cases — Purchase Orders | 59 |
| 6.6 | Test Cases — Reports | 59 |
| 6.7 | Requirements Traceability Matrix | 60 |
| 6.8 | Load Testing Results | 64 |
| 6.9 | Bug Report Template and Sample Defects | 65 |
| 7.1 | Deployment Configuration Summary | 67 |
| 7.2 | Test Run — Summary of Results | 68 |

<br>

---

<div style="page-break-after: always;"></div>

---

<h1 align="center">CHAPTER 1 INTRODUCTION</h1>

---

<h2>1.1 OVERVIEW</h2>

Inventory management constitutes one of the most fundamental pillars of operational efficiency for any organization involved in the manufacturing, distribution, or retailing of physical goods. At its core, inventory management encompasses the systematic process of ordering, storing, tracking, and controlling stock — an unbroken chain of activities that begins with raw material procurement from suppliers and culminates in the delivery of finished products to end consumers. The efficacy of this chain directly governs a business's ability to meet customer demand, minimize operational waste, optimize cash flow, and sustain a competitive advantage in the marketplace. In an increasingly globalized and digital economy, where customer expectations regarding product availability and delivery speed have risen sharply, the margin for error in inventory operations has narrowed dramatically. A single missed reorder point can precipitate a stockout cascading into lost sales, diminished customer loyalty, and reputational damage. Conversely, an unchecked overstock situation can immobilize working capital in slow-moving goods, incur excessive warehousing costs, and ultimately erode profit margins through markdowns and write-offs.

Despite the critical importance of inventory management, a significant proportion of small-to-medium enterprises (SMEs) worldwide continue to rely on outdated, manual, or semi-automated methods for tracking their stock. Surveys consistently indicate that a substantial number of small businesses still manage their inventory using paper-based ledgers, standalone spreadsheets (such as Microsoft Excel), or rudimentary point-of-sale (POS) systems that lack real-time synchronization, multi-user collaboration capabilities, and advanced analytical features. These fragmented approaches introduce a host of operational vulnerabilities: data silos prevent a unified view of inventory across multiple locations; manual data entry is susceptible to transcription errors and duplication; the absence of automated reorder alerts leads to reactive rather than proactive procurement; and the lack of role-based access controls expose sensitive business data to unauthorized modification.

**StockFlow** is conceived and developed as a direct response to these pervasive challenges. It is a comprehensive, full-stack, web-based Stock Management System built on the MERN technology stack — MongoDB as the NoSQL document database, Express.js as the backend web application framework, React.js as the frontend user interface library, and Node.js as the server-side JavaScript runtime environment. StockFlow is engineered to provide an integrated, real-time, multi-role platform that consolidates all critical inventory operations — including product catalog management, stock movement tracking, supplier relationship management, purchase order processing, customer order fulfillment, low-stock alert generation, and business intelligence reporting — into a single, cohesive, and user-friendly web application.

<h2>1.2 REVIEW OF LITERATURE</h2>

The domain of inventory and stock management has been the subject of extensive academic research and commercial innovation for several decades. This section presents a comprehensive review of the relevant literature, tracing the evolution from traditional manual practices to modern web-based and cloud-native inventory management systems, and situating the StockFlow project within the broader landscape of contemporary solutions.

<h3>1.2.1 Traditional Inventory Management Practices</h3>

Historically, inventory management was conducted through entirely manual processes. Businesses maintained physical stock registers, bin cards, and ledger books in which every receipt, issue, return, and adjustment of goods was recorded by hand. The seminal work by Harris (1913) on the Economic Order Quantity (EOQ) model laid the mathematical foundation for determining optimal order quantities that minimize the combined costs of ordering and holding inventory. This model, while theoretically elegant, assumed deterministic demand and constant lead times — assumptions that rarely hold true in real-world business environments characterized by demand variability, supply chain disruptions, and seasonal fluctuations.

The introduction of spreadsheet software in the 1980s and 1990s, most notably Lotus 1-2-3 and later Microsoft Excel, represented the first significant technological augmentation to manual inventory tracking. Spreadsheets enabled businesses to organize stock data in tabular formats, perform calculations for reorder points and safety stock levels, and generate rudimentary reports. However, as noted by Muller (2011) in his comprehensive text on inventory management, spreadsheet-based systems are fundamentally limited by their single-user orientation, lack of transactional integrity, absence of referential integrity constraints, and the ever-present risk of accidental formula or data corruption. A single misplaced cell reference or inadvertent deletion can render an entire inventory record inaccurate, and such errors may go undetected for extended periods, compounding the magnitude of the discrepancy between recorded and actual stock levels.

Furthermore, traditional methods suffer from a critical temporal lag. Information about stock levels, movements, and orders is typically updated at periodic intervals — daily, weekly, or even monthly — rather than in real-time. This lag means that decision-makers operate on stale data, making it impossible to respond dynamically to sudden demand spikes, unexpected supply delays, or inventory shrinkage events. Wild (2017) extensively discusses how this information asymmetry between the point of stock activity and the point of managerial decision-making is a root cause of the "bullwhip effect" observed in supply chains, where small fluctuations in end-consumer demand amplify into progressively larger demand variations as one moves upstream in the supply chain.

<h3>1.2.2 Evolution of Digital Inventory Systems</h3>

The advent of Enterprise Resource Planning (ERP) systems in the 1990s marked a paradigm shift in inventory management. Solutions such as SAP R/3, Oracle Applications, and Microsoft Dynamics integrated inventory management with broader business functions — finance, human resources, procurement, manufacturing, and customer relationship management — within a monolithic, centralized database architecture. Jacobs and Weston (2007) documented the transformative impact of ERP systems on manufacturing planning and control, noting improvements in inventory accuracy, forecast reliability, and order-to-delivery cycle times. However, ERP systems are traditionally characterized by high acquisition and implementation costs, lengthy deployment timelines (often exceeding 12–18 months), steep learning curves, and extensive customization requirements — factors that render them inaccessible to the vast majority of SMEs. The total cost of ownership (TCO) for a mid-range ERP implementation can range from hundreds of thousands to millions of dollars, encompassing software licensing, infrastructure provisioning, consultant fees, data migration, training, and ongoing maintenance.

In parallel with the ERP evolution, standalone inventory management software packages emerged as more affordable alternatives targeted at smaller businesses. Products such as Fishbowl Inventory, inFlow Inventory, and QuickBooks Commerce offered specialized features for stock tracking, barcode scanning, and basic reporting. While more accessible than full-scale ERP systems, these desktop-based applications introduced their own set of limitations. They were typically confined to a single workstation or a local area network, precluding remote or mobile access. Data backup and disaster recovery were the responsibility of the end-user, and software updates often required manual installation and could introduce compatibility issues with existing data. The absence of web-based interfaces and cloud connectivity meant that these systems could not support the increasingly distributed and mobile nature of modern business operations.

<h3>1.2.3 Web-Based Inventory Management: The Modern Paradigm</h3>

The proliferation of cloud computing services (Amazon Web Services, Microsoft Azure, Google Cloud Platform) and the maturation of modern web development frameworks have catalyzed a fundamental shift toward web-based and Software-as-a-Service (SaaS) inventory management solutions. Contemporary platforms such as Zoho Inventory, TradeGecko (now QuickBooks Commerce), Cin7, and Sortly leverage cloud infrastructure to deliver inventory management capabilities through standard web browsers, eliminating the need for local software installation and enabling access from any internet-connected device.

Kumar and Suresh (2009) analyzed the benefits of web-based supply chain management systems and identified several key advantages: ubiquitous accessibility enabling multi-location inventory visibility; automatic software updates ensuring all users operate on the latest version; elastic scalability allowing the system to accommodate business growth; reduced IT overhead by offloading server management to cloud providers; and built-in data redundancy mechanisms for disaster recovery. The API-centric architecture of modern web applications also facilitates seamless integration with third-party services — e-commerce platforms, payment gateways, shipping carriers, and accounting software — creating interconnected ecosystems that automate data flow across business processes.

The emergence of the JavaScript full-stack development paradigm, exemplified by the MERN stack, has further democratized the creation of sophisticated web applications. Subramanian (2019) demonstrated the viability of MongoDB, Express.js, React.js, and Node.js as a cohesive technology stack for building production-grade enterprise applications, citing advantages such as a unified programming language (JavaScript) across the entire stack, the asynchronous event-driven architecture of Node.js for handling concurrent requests, the component-based reactivity of React for building dynamic user interfaces, and the schema-flexible document model of MongoDB for accommodating evolving data structures without costly database migrations.

<h3>1.2.4 Analysis of Existing Systems</h3>

To position the StockFlow project within the competitive landscape, a comparative analysis of several existing inventory management systems was conducted. The evaluation criteria included feature comprehensiveness, technology stack, deployment model, scalability, cost, and suitability for SMEs.

**Table 1.1: Comparative Analysis of Existing Inventory Management Systems**

| Feature | Zoho Inventory | Sortly | Fishbowl | StockFlow (Proposed) |
|:--------|:---------------|:-------|:---------|:---------------------|
| Deployment Model | Cloud SaaS | Cloud SaaS | On-Premise / Cloud | Cloud (Self-hosted) |
| Technology Stack | Proprietary (Java-based) | Proprietary (React Native) | Proprietary (.NET) | MERN Stack (Open-Source) |
| Multi-Role Access | Yes | Limited | Yes | Yes (4 Roles) |
| Real-time Stock Tracking | Yes | Partial | Yes | Yes |
| Purchase Order Management | Yes | No | Yes | Yes |
| Supplier Management | Yes | No | Yes | Yes |
| Customer Portal | No | No | No | Yes |
| Low-Stock Alerts | Yes | Yes | Yes | Yes (Configurable) |
| RESTful API | Yes | Limited | Yes | Yes (Fully Documented) |
| Reporting & Analytics | Yes | Basic | Yes | Yes |
| Cost | Paid (Subscription) | Paid (Subscription) | Paid (License) | Free (Open-Source) |
| Customization | Limited | Limited | Moderate | Full (Source Available) |
| Cart & Checkout | No | No | No | Yes |
| Sales & Billing | Limited | No | Yes | Yes |

*Figure 1.2: Comparison of Manual vs. Automated Inventory Systems*

[FIGURE PLACEHOLDER — A diagram or infographic comparing manual inventory processes (paper-based, Excel) with automated systems (web-based, real-time dashboards), highlighting time savings, error reduction, and real-time visibility improvements.]

*Caption: Figure 1.2 — Comparative overview illustrating the fundamental differences between manual inventory management workflows and modern automated web-based inventory systems in terms of accuracy, speed, and operational visibility.*

The analysis reveals that while established commercial solutions offer robust feature sets, they are predominantly proprietary, subscription-based, and afford limited customization capacity to end-users. StockFlow differentiates itself by being fully open-source, built on a modern and widely adopted technology stack, and specifically designed with a customer-facing portal — a feature absent in most competing solutions in the SME segment.

<h3>1.2.5 The MERN Stack for Enterprise Web Applications</h3>

The selection of the MERN stack as the foundational technology for StockFlow is grounded in both technical merit and practical considerations that are well-documented in contemporary software engineering literature.

**MongoDB**, a document-oriented NoSQL database, stores data as flexible JSON-like documents (BSON format) rather than in rigid relational tables. Banker et al. (2016) highlight MongoDB's advantages for application development: its schema-less design allows developers to iterate rapidly on data models without executing ALTER TABLE statements; its horizontal scalability through sharding enables it to handle large volumes of data and high-throughput workloads; and its rich query language supports complex queries, aggregations, and text search. For an inventory management system where product attributes, order structures, and user profiles may vary significantly and evolve over time, MongoDB's document model provides exceptional flexibility.

**Express.js** is a minimal, un-opinionated web application framework for Node.js that provides a robust set of utilities for building web servers and RESTful APIs. Its middleware architecture allows developers to compose request-processing pipelines from modular, reusable components — a pattern that aligns naturally with cross-cutting concerns such as authentication, logging, input validation, error handling, and rate limiting, all of which are critical in an inventory management context where data integrity and security are paramount.

**React.js**, developed and maintained by Meta (Facebook), has established itself as the dominant JavaScript library for building user interfaces. Its component-based architecture, virtual DOM reconciliation algorithm, and unidirectional data flow model enable the construction of highly interactive, performant, and maintainable user interfaces. The React Context API, employed extensively in StockFlow for managing authentication state, shopping cart state, notification state, and theme preferences, provides a lightweight alternative to external state management libraries (such as Redux) for applications of moderate complexity. Combined with Vite — a next-generation frontend build tool leveraging native ES modules and esbuild for instantaneous hot module replacement during development — React delivers an exceptional developer experience and production-grade performance.

**Node.js**, built on Google's V8 JavaScript engine, provides a non-blocking, event-driven I/O model that makes it ideally suited for building scalable network applications. Its single-threaded event loop, augmented by libuv's thread pool for file system and DNS operations, can handle thousands of concurrent connections with minimal resource overhead, making it well-suited for serving the real-time data requirements of an inventory management dashboard used simultaneously by multiple users.

<h2>1.3 IDENTIFICATION OF THE PROBLEM</h2>

Based on the comprehensive review of existing literature and an in-depth analysis of the prevailing practices and available solutions for inventory management, the following specific problem areas have been identified that the StockFlow project aims to address:

1. **Fragmented Operational Workflows:** Many SMEs manage different aspects of their inventory operations using disconnected tools — a spreadsheet for stock tracking, an email chain for supplier communication, a paper form for customer orders, and a separate accounting package for financial records. This fragmentation creates data silos, impedes cross-functional visibility, and introduces reconciliation overhead.

2. **Absence of Real-Time Inventory Visibility:** Traditional and semi-automated systems update stock information in batch mode (daily or weekly reconciliations), leaving managers without accurate, up-to-the-minute knowledge of current stock levels, pending orders, and in-transit goods. This information lag directly contributes to both overstocking and stockout situations.

3. **Lack of Automated Alert Mechanisms:** Without configurable threshold-based alert systems, businesses rely on manual stock audits or periodic reviews to identify items approaching critically low levels. This reactive approach inevitably leads to emergency procurement at premium prices or, worse, lost sales due to unavailability.

4. **Inadequate Role-Based Access Control:** In many existing systems, particularly spreadsheet-based ones, there is no mechanism to restrict user access based on organizational roles. All users have identical read-write permissions, creating risks of unauthorized data modification, accidental data loss, and security breaches.

5. **Poor Supplier Relationship Visibility:** Effective supplier management requires tracking supplier performance metrics, monitoring purchase order fulfillment rates, and maintaining a comprehensive history of transactions. Most lightweight inventory tools lack dedicated supplier management modules, forcing businesses to maintain this information in separate, disconnected systems.

6. **Absence of a Customer-Facing Interface:** The majority of standalone inventory management systems are designed exclusively for internal use by warehouse staff, managers, and administrators. They do not provide a customer-facing portal through which end-customers can browse available products, place orders, and track their order status — a capability that is increasingly expected in the era of e-commerce.

7. **High Cost and Limited Customizability of Commercial Solutions:** Enterprise-grade inventory management solutions (SAP, Oracle) carry prohibitive cost structures for SMEs, while more affordable alternatives are often proprietary and offer limited customization possibilities. An open-source, self-hosted solution built on widely known technologies addresses both concerns simultaneously.

<h2>1.4 OBJECTIVES OF THE PROJECT</h2>

In light of the identified problems, the primary and secondary objectives of the StockFlow project are defined as follows:

1. To design and develop a comprehensive, full-stack, web-based Stock Management System using the MERN stack that integrates all critical inventory operations into a single unified platform.

2. To implement a secure, JWT-based multi-role authentication and authorization system supporting Administrator, Manager, Staff, and Customer roles with granular permission controls.

3. To provide complete product lifecycle management functionality including creation, categorization, updating, deletion, and real-time stock level tracking.

4. To develop a purchase order management module with supplier integration, enabling the creation, approval, tracking, receiving, and payment processing of purchase orders.

5. To build a customer-facing portal with product browsing, shopping cart, checkout, and order tracking capabilities.

6. To implement a configurable, threshold-based low-stock alert and notification system that proactively informs administrators and managers of critical inventory levels.

7. To develop comprehensive reporting and analytics features that provide actionable business intelligence through visual dashboards, filterable data tables, and exportable reports.

8. To design and implement a RESTful API layer following industry best practices to ensure modularity, scalability, and potential future integration with third-party systems.

9. To ensure the application adheres to modern software engineering standards including responsive design, security best practices (rate limiting, input validation, password hashing), and version control discipline.

<h2>1.5 SCOPE OF THE PROJECT</h2>

The scope of the StockFlow project encompasses the following functional domains and boundaries:

**In Scope:**

- User authentication and profile management (registration, login, password reset, role-based dashboards).
- Product management (CRUD operations, categorization, stock level management).
- Stock movement tracking (inbound and outbound movements with audit trail).
- Supplier management (supplier profiles, performance tracking).
- Purchase order management (creation, approval workflow, receiving, payment tracking, delivery status).
- Customer order management (order placement, status updates, order history).
- Sales and billing interface (invoicing, transaction management).
- Shopping cart and checkout workflow.
- Low-stock alert system with configurable thresholds.
- Notification system (in-app notifications and toast notifications).
- Reports and analytics (sales reports, stock reports, movement reports, exportable data).
- Responsive web interface accessible on desktop, tablet, and mobile browsers.

**Out of Scope:**

- Hardware integration (barcode scanners, RFID readers, IoT sensors).
- Mobile native application development (iOS/Android).
- Multi-warehouse or multi-location inventory tracking.
- Advanced demand forecasting using machine learning algorithms.
- Third-party payment gateway integration for live financial transactions.
- Multi-currency and multi-language support.

<h2>1.6 ORGANIZATION OF THE REPORT</h2>

This report is structured into seven comprehensive chapters, each addressing a distinct phase of the software development lifecycle as applied to the StockFlow project:

**Chapter 1 — Introduction:** Provides an overview of the project, a detailed review of existing literature and systems in the inventory management domain, identification of the specific problems addressed, and a statement of the project's objectives and scope.

**Chapter 2 — Software Requirements Specification (SRS):** Presents a formal SRS document conforming to the IEEE 830 standard, detailing the product perspective, functional and non-functional requirements, user classes, operating environment, assumptions, and use case models.

**Chapter 3 — System Design:** Elaborates the system and application architecture, including the three-tier client–server model, frontend and backend architectural patterns, GUI mockup descriptions, the complete RESTful API design catalogue, MongoDB collection schemas, and the technology stack rationale.

**Chapter 4 — Project Planning:** Describes the Agile Scrum methodology adopted for the project, module decomposition, task breakdown, resource allocation, time scheduling (Gantt chart), and risk management strategies.

**Chapter 5 — Development:** Documents the coding standards and conventions followed, the step-by-step development environment setup, Git version control configuration, and key implementation details including authentication middleware, state management, and security measures.

**Chapter 6 — Software Testing:** Presents the comprehensive test plan, test scenarios, detailed test cases for all major modules, the requirements traceability matrix, and the results of unit, integration, functional, and load testing, along with the bug reporting process.

**Chapter 7 — Deployment and Results:** Describes the deployment strategy for the frontend, backend, and database components, presents the test run results and application screenshots, discusses potential future enhancements, and provides the concluding remarks for the project.

---


<h1 align="center">CHAPTER 2 SOFTWARE REQUIREMENTS SPECIFICATION</h1>

---

<h2>2.1 INTRODUCTION</h2>

This chapter presents the Software Requirements Specification (SRS) document for the StockFlow Stock Management System. The SRS has been prepared in accordance with the guidelines prescribed by the IEEE Standard 830-1998 (IEEE Recommended Practice for Software Requirements Specifications), which provides a standardized framework for documenting the functional and non-functional requirements of a software system in a clear, unambiguous, complete, consistent, and verifiable manner. The purpose of this document is to serve as a binding agreement between the development team and the project stakeholders (including the project guide and academic evaluators) regarding the expected behavior, capabilities, constraints, and quality attributes of the StockFlow system.

The intended audience for this SRS includes: (a) the development team members who will implement the system based on the requirements documented herein; (b) the project guide and academic evaluators who will assess the completeness and correctness of the implementation; (c) testers who will design and execute test cases to validate that the implemented system conforms to the specified requirements; and (d) future maintainers who may extend or modify the system and require a comprehensive understanding of the original requirements baseline.

The scope of this SRS covers all software components of the StockFlow system, including the React-based frontend client application, the Node.js/Express.js backend API server, and the MongoDB database layer, along with all inter-component communication protocols and external interface requirements.

<h2>2.2 OVERALL DESCRIPTION</h2>

<h3>2.2.1 Product Perspective</h3>

StockFlow is a self-contained, full-stack web application designed to operate as an independent system without dependencies on any external enterprise software or legacy infrastructure. It is architected as a three-tier client–server application comprising a presentation tier (React single-page application served via Vite), a business logic tier (Node.js/Express.js RESTful API server), and a data persistence tier (MongoDB NoSQL database).

The system is designed to be accessed through standard modern web browsers (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari) on desktop and mobile devices. The frontend communicates with the backend exclusively through well-defined RESTful API endpoints over HTTP/HTTPS, ensuring a clean separation between the user interface and the server-side logic. This architectural separation enables independent deployment, scaling, and evolution of each tier.

[FIGURE PLACEHOLDER — System Context Diagram showing StockFlow at the center, with external entities: Admin, Manager, PurchaseStaff, SalesStaff, Customer, MongoDB Database, and Web Browser]

*Caption: Figure 2.1 — System Context Diagram illustrating the StockFlow system boundary and its interactions with external actors and systems.*

<h3>2.2.2 Product Functions</h3>

At a high level, the StockFlow system provides the following major functional capabilities:

1. **User Authentication and Authorization:** Secure registration, login, password reset, and role-based access control for five distinct user roles (Admin, Manager, SalesStaff, PurchaseStaff, Customer).

2. **Product Catalog Management:** Complete CRUD (Create, Read, Update, Delete) operations for product entries, including attributes such as product ID, name, selling price, cost price, quantity, minimum stock level, category, supplier association, expiry date tracking, and food product classification.

3. **Category Management:** Hierarchical product categorization with support for parent-child category relationships, custom color coding, icon assignment, and active/inactive status toggling.

4. **Stock Movement Tracking:** Recording and auditing of all inbound ("In") and outbound ("Out") stock movements with automatic quantity adjustment, recorder identification, and timestamping.

5. **Supplier Management:** Comprehensive supplier profile management including contact person details, communication information, GST number, payment terms, and supplier performance analytics.

6. **Purchase Order Management:** End-to-end purchase order lifecycle management from draft creation through to receiving and payment, supporting statuses (Draft, Sent, Acknowledged, Partially Received, Fully Received, Cancelled), multi-item orders, tax calculation, payment tracking with multiple payment methods (Cash, Bank Transfer, Check, UPI, Card), and delivery tracking.

7. **Customer Order Management:** Customer-facing order placement with multi-item shopping cart, checkout workflow, delivery address management, order status tracking (Processing, Confirmed, Shipped, Out for Delivery, Delivered, Cancelled), payment status monitoring, return processing, and order timeline visualization.

8. **Sales and Billing:** Point-of-sale billing interface for SalesStaff with invoice generation and transaction management capabilities.

9. **Alert and Notification System:** Configurable low-stock threshold alerts, product expiry notifications, order status change notifications, and system notifications delivered in-app with read/unread status tracking.

10. **Reports and Analytics:** Generation of inventory summary reports, sales reports, and stock movement reports with data export functionality.

11. **User Profile Management:** User profile viewing and editing with address management for all user roles.

<h3>2.2.3 User Classes and Characteristics</h3>

The StockFlow system supports five distinct user classes, each with different privilege levels, access patterns, and functional requirements. The following table provides a detailed description of each user class.

**Table 2.1: User Classes and Characteristics**

| User Class | Description | Technical Proficiency | Access Level | Primary Functions |
|:-----------|:------------|:---------------------|:-------------|:------------------|
| **Admin** | System administrator with full access to all modules and system configuration capabilities. Responsible for user management, system monitoring, and overall oversight. | High | Full (unrestricted) | User CRUD, Product CRUD, Category CRUD, Supplier CRUD, Order Management, Stock Movements, Reports, Alerts, Purchase Orders, Dashboard |
| **Manager** | Mid-level supervisory role with access to operational modules and reporting. Cannot manage system users. | Moderate–High | Operational + Reporting | Dashboard, Products, Categories, Suppliers, Stock Movements, Reports, Purchase Orders, Sales Management, Cart |
| **PurchaseStaff** | Staff member responsible for procurement and supplier interactions. Focused on purchase operations. | Moderate | Purchase Operations | Dashboard, Products, Suppliers, Stock Movements, Purchase Orders |
| **SalesStaff** | Staff member responsible for customer-facing sales operations and billing. | Moderate | Sales Operations | Sales Billing, Sales Returns, Stock Check |
| **Customer** | External end-user who browses products, places orders, and tracks deliveries. Has the most restricted access. | Low–Moderate | Customer Portal Only | Shop/Browse Products, Cart, Checkout, Order Tracking, Profile, Returns |

<h3>2.2.4 Operating Environment</h3>

The StockFlow system is designed to operate within the following hardware and software environment:

**Client-Side (Frontend) Environment:**
- **Operating System:** Any modern operating system (Windows 10+, macOS 10.15+, Linux, Android 8+, iOS 12+)
- **Web Browser:** Google Chrome 90+, Mozilla Firefox 88+, Microsoft Edge 90+, Safari 14+
- **Screen Resolution:** Minimum 360×640 pixels (mobile); recommended 1366×768 pixels (desktop)
- **Network:** Active internet connection (minimum 1 Mbps bandwidth)
- **JavaScript:** Must be enabled in the browser

**Server-Side (Backend) Environment:**
- **Operating System:** Any OS supporting Node.js (Windows, macOS, Linux — Linux recommended for production)
- **Runtime:** Node.js version 14.0 or higher
- **Package Manager:** npm version 6.0 or higher
- **Memory:** Minimum 512 MB RAM; recommended 2 GB RAM
- **Storage:** Minimum 1 GB disk space for application files and dependencies

**Database Environment:**
- **Database Server:** MongoDB version 4.4 or higher
- **Storage:** Minimum 5 GB disk space for database files (scalable based on data volume)
- **Connection:** MongoDB connection string via `MONGO_URI` environment variable

<h3>2.2.5 Design and Implementation Constraints</h3>

The following constraints have been identified and adhered to throughout the design and development process:

1. **Technology Stack Constraint:** The system must be implemented exclusively using the MERN stack — MongoDB, Express.js, React.js, and Node.js — as mandated by the project requirements.

2. **Single-Language Constraint:** JavaScript (including JSX for React components) is the sole programming language used across the entire stack, ensuring language homogeneity and reducing cognitive overhead for the development team.

3. **RESTful API Constraint:** All client–server communication must adhere to REST (Representational State Transfer) architectural principles, using standard HTTP methods (GET, POST, PUT, DELETE) and JSON as the data interchange format.

4. **Stateless Authentication:** The backend API server must be stateless, with authentication implemented via JSON Web Tokens (JWT) rather than server-side sessions, enabling horizontal scalability.

5. **Rate Limiting:** API endpoints must enforce rate limiting to prevent brute-force attacks and denial-of-service scenarios. A global limit of 100 requests per 15-minute window and a stricter auth-specific limit of 10 requests per 15-minute window are enforced.

6. **Environment-Based Configuration:** All sensitive configuration parameters (database connection strings, JWT secrets, API keys) must be stored in environment variables (`.env` file) and must never be committed to version control.

7. **Password Security:** User passwords must be hashed using bcryptjs before storage. Plaintext passwords must never be persisted or transmitted in API responses.

<h3>2.2.6 Assumptions and Dependencies</h3>

**Assumptions:**
- Users have access to a modern web browser with JavaScript enabled.
- The deployment environment has Node.js and MongoDB pre-installed or available as managed services.
- Users possess basic computer literacy sufficient to navigate a web-based graphical interface.
- Network connectivity between the client, server, and database tiers is reliable and low-latency.
- The application will initially serve a single organizational unit (single warehouse/store) and does not require multi-tenancy support.

**Dependencies:**
- **Mongoose (v7+):** ODM library for MongoDB, required for schema definition, validation, and database operations.
- **jsonwebtoken (v9+):** Library for generating and verifying JWT tokens for authentication.
- **bcryptjs (v2+):** Library for hashing and comparing passwords.
- **cors (v2+):** Middleware for enabling Cross-Origin Resource Sharing between React frontend and Express backend.
- **express-rate-limit (v6+):** Middleware for rate limiting API requests.
- **dotenv (v16+):** Module for loading environment variables from `.env` files.
- **React Router (v6+):** Client-side routing library for single-page application navigation.
- **Vite (v4+):** Frontend build tool and development server.

<h2>2.3 SPECIFIC REQUIREMENTS</h2>

The system encompasses several functional modules including User Authentication (Registration, Login, RBAC), Product Management (CRUD operations, low-stock alerts), Order Management (Cart, Checkout, Status tracking), Purchase Orders (Supplier selection, receiving, payments), and Reports (Inventory valuation). Non-functional requirements dictate a maximum API response time of 500ms, JWT-based security with password hashing, and a responsive frontend accessible across all modern browsers.

<h2>2.4 USE CASE DIAGRAMS</h2>

**Use Case Diagram — Administrator**

[FIGURE PLACEHOLDER — UML Use Case Diagram showing the Admin actor connected to: Login, Manage Users, Manage Products, Manage Categories, Manage Suppliers, View Dashboard, Track Stock Movements, Manage Customer Orders, Configure Alerts, Generate Reports, View Profile]

*Caption: Figure 2.2 — Use Case Diagram for the Administrator role showing all accessible system functions including full CRUD operations on users, products, categories, and suppliers, as well as dashboard access, order management, and report generation.*

**Use Case Diagram — Manager**

[FIGURE PLACEHOLDER — UML Use Case Diagram showing the Manager actor connected to: Login, View Dashboard, Manage Products, Manage Categories, Manage Suppliers, Track Stock Movements, Manage Purchase Orders, View Sales Management, Generate Reports, View Profile]

*Caption: Figure 2.3 — Use Case Diagram for the Manager role depicting operational access to inventory management, procurement, sales oversight, and reporting functions.*

**Use Case Diagram — Customer**

[FIGURE PLACEHOLDER — UML Use Case Diagram showing the Customer actor connected to: Register, Login, Browse Products, Add to Cart, Checkout, Track Orders, Request Return, View Profile, Forgot Password]

*Caption: Figure 2.4 — Use Case Diagram for the Customer role illustrating the e-commerce workflow from product browsing through order tracking and returns.*

<h2>2.5 USE CASE DESCRIPTIONS</h2>

**Table 2.9: Use Case Description — UC-01: User Login**

| Field | Description |
|:------|:------------|
| **Use Case ID** | UC-01 |
| **Use Case Name** | User Login |
| **Primary Actor** | Any registered user (Admin, Manager, PurchaseStaff, SalesStaff, Customer) |
| **Precondition** | The user has a registered account with valid credentials. The system is operational and accessible. |
| **Main Flow** | 1. The user navigates to the login page (`/login`). 2. The user enters their username and password. 3. The user clicks the "Login" button. 4. The system validates the credentials against the database. 5. The system generates a JWT token containing the user's ID and role. 6. The system stores the token in the client's localStorage. 7. The system redirects the user to their role-appropriate dashboard (Admin/Manager/PurchaseStaff → `/dashboard`; Customer → `/shop`; SalesStaff → `/sales`). |
| **Alternate Flow** | 3a. The user clicks "Forgot Password" → redirected to `/forgot-password`. 3b. The user clicks "Register" → redirected to `/register` or `/customer-register`. |
| **Exception Flow** | 4a. Invalid credentials → The system displays an error message "Invalid username or password." 4b. Rate limit exceeded → The system displays "Too many auth attempts, please try again later." |
| **Postcondition** | The user is authenticated and redirected to their respective dashboard/portal with a valid JWT token stored locally. |

**Table 2.10: Use Case Description — UC-02: Add Product**

| Field | Description |
|:------|:------------|
| **Use Case ID** | UC-02 |
| **Use Case Name** | Add New Product |
| **Primary Actor** | Admin, Manager, PurchaseStaff |
| **Precondition** | The actor is logged in and has navigated to the Products page (`/products`). At least one supplier and one category exist in the system. |
| **Main Flow** | 1. The actor clicks the "Add Product" button. 2. The system displays a product creation form/modal. 3. The actor fills in product details: name, selling price, cost price, initial quantity, minimum stock level, category (dropdown), supplier (dropdown), image URL, expiry date (optional), food product flag. 4. The actor clicks "Save" or "Submit." 5. The system validates the input data. 6. The system sends a POST request to `/api/products`. 7. The backend generates a unique productId, creates the product document, and returns a success response. 8. The system refreshes the product list to display the new product. |
| **Exception Flow** | 5a. Validation failure (missing required fields) → The system highlights the invalid fields with error messages. 6a. Duplicate productId → The system displays "Product ID already exists." 6b. Server error → The system displays a generic error notification. |
| **Postcondition** | The new product is persisted in the MongoDB `products` collection and is visible in the product listing with its initial stock quantity. |

**Table 2.11: Use Case Description — UC-03: Place Customer Order**

| Field | Description |
|:------|:------------|
| **Use Case ID** | UC-03 |
| **Use Case Name** | Place Customer Order |
| **Primary Actor** | Customer |
| **Precondition** | The Customer is logged in and has one or more items in their shopping cart. |
| **Main Flow** | 1. The Customer navigates to Cart (`/cart`) and reviews items. 2. The Customer clicks "Proceed to Checkout." 3. The system displays the Checkout page (`/checkout`) with delivery address form and payment method selection. 4. The Customer fills in delivery address (name, street, city, state, zip code, phone). 5. The Customer selects a payment method (default: "Cash on Delivery"). 6. The Customer clicks "Place Order." 7. The system sends a POST request to `/api/orders` with items, total, address, and payment info. 8. The backend generates a unique orderId, creates the order document with status "Processing" and payment status "Pending," decrements product quantities, and returns success. 9. The system clears the cart and redirects to Order Confirmation/Tracking. |
| **Exception Flow** | 7a. Insufficient stock for any item → The system displays "Insufficient stock for [product name]." 7b. Network error → The system displays a retry prompt. |
| **Postcondition** | The order is created in the `orders` collection, product quantities are decremented, the cart is cleared, and the Customer can view the order in their order history at `/orders`. |

---

<h1 align="center">CHAPTER 3 SYSTEM DESIGN</h1>

---

<h2>3.1 SYSTEM ARCHITECTURE</h2>

The StockFlow system is designed using a **three-tier client–server architecture**, which is one of the most widely adopted architectural patterns for modern web applications. This pattern enforces a strict separation of concerns by organizing the system into three logically distinct layers, each responsible for a specific aspect of the application's functionality. This separation enables independent development, testing, deployment, and scaling of each tier, and promotes maintainability by localizing changes to the affected tier without cascading side effects.

<h3>3.1.1 Three-Tier Client–Server Architecture</h3>

**Tier 1 — Presentation Tier (Frontend Client):**
The presentation tier is implemented as a React.js single-page application (SPA) built and bundled using Vite. This tier is responsible for rendering the graphical user interface, capturing user input, managing client-side application state (via React Context API), performing client-side form validation, and communicating with the backend API via asynchronous HTTP requests (using the `fetch` API). The SPA architecture ensures that page transitions are instantaneous (no full-page reloads), providing a fluid, desktop-application-like user experience. React Router v6 handles client-side routing, mapping URL paths to their corresponding page components.

The frontend sources reside in the `frontend/src/` directory and are organized into four primary subdirectories:
- `pages/` — 29 page-level components representing distinct screens (Dashboard, Products, Login, etc.)
- `components/` — 7 reusable UI components (SidebarLayout, CustomerLayout, ProtectedRoute, CartSidebar, NotificationsPanel, ToastNotifications)
- `context/` — 5 React Context providers (AuthContext, CartContext, NotificationContext, PurchaseToastContext, ThemeContext)
- `utils/` — Utility functions and configuration files

**Tier 2 — Application/Business Logic Tier (Backend API Server):**
The business logic tier is implemented as a Node.js application using the Express.js web framework. This tier exposes a comprehensive RESTful API that serves as the sole interface between the frontend and the database. It is responsible for: authenticating and authorizing incoming requests via JWT middleware; validating and sanitizing input data; executing business logic (e.g., calculating order totals, adjusting stock quantities upon order placement, determining PO payment status); performing CRUD operations on the MongoDB database through Mongoose ODM; and formatting and returning appropriate HTTP responses with status codes.

The backend sources reside in the `backend/` directory and follow an MVC-inspired (Model–View–Controller) organization:
- `models/` — 10 Mongoose schema definitions (User, Product, Order, Supplier, PurchaseOrder, Movement, Category, Notification, AlertThreshold, Report)
- `controllers/` — 10 controller modules containing business logic functions
- `routes/` — 12 route definition modules mapping HTTP endpoints to controller functions
- `middleware/` — Authentication and authorization middleware (JWT verification, role-based access control)
- `config/` — Database connection configuration
- `services/` — Service layer modules for complex business operations
- `utils/` — Utility functions and helpers

**Tier 3 — Data Persistence Tier (Database):**
The data persistence tier is implemented using MongoDB, a document-oriented NoSQL database. MongoDB stores data as flexible BSON (Binary JSON) documents organized into collections. The Mongoose ODM library provides a schema-based abstraction over MongoDB's native driver, enabling the definition of document schemas with type validation, default values, unique constraints, and indexing. This tier is responsible for the durable storage, retrieval, and querying of all application data.

[FIGURE PLACEHOLDER — A three-tier architecture diagram showing: Browser (React + Vite) ↔ HTTP/JSON ↔ Express.js API Server (Node.js) ↔ Mongoose ODM ↔ MongoDB Database. Each tier is labeled with its technologies and responsibilities.]

*Caption: Figure 3.1 — Three-Tier System Architecture of StockFlow showing the Presentation Tier (React SPA), Business Logic Tier (Express.js API), and Data Persistence Tier (MongoDB), along with their inter-tier communication protocols.*

<h3>3.1.2 Component Interaction Diagram</h3>

The following diagram illustrates the interaction flow between the major system components during a typical user operation (e.g., placing a customer order):

[FIGURE PLACEHOLDER — Sequence/interaction diagram showing: User → Browser (React) → HTTP POST /api/orders → Express Router → Auth Middleware (JWT verify) → Order Controller → Mongoose Model → MongoDB → Response chain back to User with order confirmation]

*Caption: Figure 3.2 — Component Interaction Diagram showing the complete request–response lifecycle for a customer order placement, illustrating the flow through authentication middleware, controller logic, Mongoose operations, and database persistence.*

<h2>3.2 APPLICATION ARCHITECTURE</h2>

<h3>3.2.1 Frontend Architecture (React + Vite)</h3>

The frontend application follows a **component-based architecture** leveraging React's declarative UI paradigm. The application is structured hierarchically with a clear separation between layout components, page components, reusable UI components, and state management contexts.

**Application Entry Point and Provider Hierarchy:**
The application bootstraps in `main.jsx`, where the root React component is wrapped in a series of nested Context Providers that make shared state universally accessible throughout the component tree:

```
<BrowserRouter>
  <AuthProvider>          ← Authentication state (user, token, role)
    <CartProvider>        ← Shopping cart state (items, quantities, totals)
      <NotificationProvider>  ← In-app notifications
        <PurchaseToastProvider> ← Toast notifications for purchase operations
          <ThemeProvider>       ← Dark/light theme preference
            <App />            ← Root routing component
          </ThemeProvider>
        </PurchaseToastProvider>
      </NotificationProvider>
    </CartProvider>
  </AuthProvider>
</BrowserRouter>
```

**Routing Architecture:**
The `App.jsx` component defines all application routes using React Router v6's `<Routes>` and `<Route>` components. Routes are categorized into:

1. **Public Routes** (no authentication required): `/login`, `/register`, `/customer-register`, `/forgot-password`, `/reset-password/:token`
2. **Protected Admin/Staff Routes** (wrapped in `<ProtectedRoute>` and `<SidebarLayout>`): `/dashboard`, `/products`, `/categories`, `/suppliers`, `/users`, `/movement`, `/reports`, `/purchase`, `/sales`, `/sales-management`, `/admin-orders`
3. **Protected Customer Routes** (wrapped in `<ProtectedRoute>` and `<CustomerLayout>`): `/shop`, `/cart`, `/checkout`, `/orders`, `/profile`

The `<ProtectedRoute>` component enforces authentication by checking for a valid JWT token and verifies role-based authorization by comparing the user's role against the `allowedRoles` prop array.

[FIGURE PLACEHOLDER — React component hierarchy tree showing App at the root, branching into SidebarLayout and CustomerLayout, which contain their respective page components]

*Caption: Figure 3.3 — Frontend Component Hierarchy showing the two primary layout branches (SidebarLayout for admin/staff, CustomerLayout for customers) and their nested page components.*

<h3>3.2.2 Backend Architecture (Node.js + Express.js)</h3>

The backend follows an **MVC-inspired layered architecture** where each layer has a clearly defined responsibility:

**Layer 1 — Routes (Routing Layer):**
Twelve route modules in the `routes/` directory define the URL-to-handler mapping. Each route file uses `express.Router()` to create modular, mountable route handlers. Routes are mounted on the Express app in `server.js` with their respective base paths (e.g., `app.use('/api/products', require('./routes/productRoutes'))`).

**Layer 2 — Middleware (Cross-Cutting Concerns):**
The middleware layer handles concerns that span multiple routes:
- **`auth.js`** — JWT token verification middleware that extracts tokens from `x-auth-token` header or `Authorization: Bearer` header, verifies them against `JWT_SECRET`, and attaches the decoded user payload to `req.user`.
- **`authorize(roles[])`** — Role-based access control middleware that checks if `req.user.role` is included in the allowed roles array. Returns 403 Forbidden if the user's role lacks permission.
- **Rate Limiting** — Global rate limiter (100 req/15 min) and auth-specific rate limiter (10 req/15 min) configured in `server.js`.
- **CORS** — Cross-Origin Resource Sharing middleware allowing the React frontend to communicate with the Express backend.
- **JSON Parser** — `express.json()` middleware for parsing JSON request bodies.

**Layer 3 — Controllers (Business Logic):**
Ten controller modules contain the core business logic functions. Each controller function:
1. Receives the parsed HTTP request (`req`) with authenticated user info (`req.user`)
2. Validates input data
3. Performs business logic operations (calculations, status transitions, data transformations)
4. Interacts with Mongoose models to read/write data
5. Returns an appropriate HTTP response with status code and JSON body

**Layer 4 — Models (Data Access):**
Ten Mongoose model definitions provide the schema-based interface to MongoDB collections. Models define field types, validation rules, default values, enum constraints, references (ObjectId refs for relational queries via `populate()`), indexes for query optimization, and static/instance methods for reusable data operations.

[FIGURE PLACEHOLDER — Layered architecture diagram showing: HTTP Request → Routes → Middleware Pipeline (CORS → Rate Limit → JSON Parser → Auth → Authorize) → Controller → Model → MongoDB → HTTP Response]

*Caption: Figure 3.4 — Backend MVC Architecture showing the layered request processing pipeline from incoming HTTP request through routing, middleware, controller logic, and data access layers.*

<h3>3.2.3 Database Architecture (MongoDB)</h3>

The StockFlow database consists of **10 MongoDB collections** that collectively store all application data. While MongoDB is a NoSQL database without enforced foreign key constraints, the application maintains referential integrity at the application layer through Mongoose's `ObjectId` references and the `ref` property, which enables the use of Mongoose's `populate()` method for JOIN-like query operations.

**Collection Relationships:**
- `users` ← referenced by → `orders` (customerId), `notifications` (userId), `alertthresholds` (userId)
- `products` ← referenced by → `orders.items` (productId), `movements` (productId), `purchaseorders.items` (productId), `notifications` (productId), `alertthresholds` (productId)
- `suppliers` ← referenced by → `purchaseorders` (supplierId), `products` (supplierId as string), `notifications` (supplierId)
- `categories` ← self-referencing → `categories` (parentId for hierarchy)

[FIGURE PLACEHOLDER — ER-style diagram showing all 10 collections as entities with their key fields and relationship lines (1:N, N:M) between them]

*Caption: Figure 3.5 — MongoDB Collections and Relationships diagram showing the 10 collections and their inter-document references, illustrating the application-level relational structure within the NoSQL document model.*

<h2>3.3 GUI MOCKUP DESCRIPTIONS</h2>

<h3>3.3.1 Login and Registration Screens</h3>

The **Login Page** (`/login`) presents a centered, card-based authentication form against a visually appealing background. The form contains fields for username and password, a "Login" submit button, and links to "Forgot Password," "Register" (for staff accounts), and "Customer Register" (for customer accounts). The design employs a modern glassmorphism aesthetic with subtle animations, providing visual feedback during authentication processing via a loading spinner on the submit button. Error messages appear as styled alert banners below the form header.

The **Registration Pages** (`/register` and `/customer-register`) extend the login card with additional fields. The staff registration form includes username, email, password, and phone. The customer registration form additionally captures address information (street, city, state, zip code, country) to support delivery operations.

[FIGURE PLACEHOLDER — Wireframe/mockup of the Login screen]

*Caption: Figure 3.6 — GUI Mockup of the Login Screen showing the centered authentication card with username/password fields, login button, and navigation links to registration and password recovery.*

<h3>3.3.2 Admin Dashboard</h3>

The **Dashboard** (`/dashboard`) is the primary landing page for Admin, Manager, and PurchaseStaff users. It features a comprehensive overview organized into several sections:

- **KPI Summary Cards:** Four prominent metric cards displaying Total Products, Total Orders, Total Revenue, and Low-Stock Item Count. Each card uses distinct color coding and iconography.
- **Charts and Graphs:** Visual representations of sales trends, stock distribution by category, and recent order activity using chart components.
- **Recent Activity Feed:** A chronological list of recent system events (new orders, stock movements, low-stock alerts).
- **Quick Action Buttons:** Shortcuts to frequently used operations (Add Product, Create PO, View Reports).

[FIGURE PLACEHOLDER — Wireframe/mockup of the Admin Dashboard]

*Caption: Figure 3.7 — GUI Mockup of the Admin Dashboard showing KPI summary cards, charts, recent activity feed, and quick action navigation within the SidebarLayout.*

<h3>3.3.3 Product Management Interface</h3>

The **Products Page** (`/products`) provides a comprehensive interface for managing the product catalog. It features a toolbar with search, filter-by-category, and "Add Product" button. Products are displayed in a responsive data table with columns for Product ID, Name, Category, Price, Cost Price, Quantity, Min Stock, Supplier, and Actions (Edit, Delete). Products with quantity at or below the minimum stock level are highlighted with a visual warning indicator. Clicking "Add Product" or "Edit" opens a modal form with all product fields.

[FIGURE PLACEHOLDER — Wireframe/mockup of the Product Management screen]

*Caption: Figure 3.8 — GUI Mockup of the Product Management Interface showing the data table with filtering, low-stock highlighting, and the add/edit modal form.*

<h3>3.3.4 Purchase Order Management</h3>

The **Purchase Management Page** (`/purchase`) is a feature-rich interface for the complete purchase order lifecycle. It includes tabs or sections for: PO List (with status filters), Create New PO, PO Detail View (with line items, receiving, payments, and delivery tracking sub-sections), and Statistics Overview. The PO creation form allows selecting a supplier, adding multiple line items with product, quantity, and unit price, and automatically calculates totals. The detail view provides action buttons for status transitions, partial receiving, and payment recording.

[FIGURE PLACEHOLDER — Wireframe/mockup of the Purchase Order Management screen]

*Caption: Figure 3.9 — GUI Mockup of the Purchase Order Management Module showing the PO list, creation form, and detail view with receiving, payment, and delivery tracking sections.*

<h3>3.3.5 Sales and Billing Interface</h3>

The **Sales Billing Page** (`/sales`) provides a point-of-sale interface for SalesStaff users. It features a product search/browse panel, a current transaction panel showing selected items with quantities and prices, automatic total calculation, customer selection, and payment processing. The interface is optimized for rapid billing operations with keyboard shortcuts and auto-complete product search.

[FIGURE PLACEHOLDER — Wireframe/mockup of the Sales Billing interface]

*Caption: Figure 3.10 — GUI Mockup of the Sales Billing Interface showing the dual-panel layout with product browser and transaction summary.*

<h3>3.3.6 Customer Portal</h3>

The **Customer Portal** (`/shop`, `/cart`, `/checkout`, `/orders`) provides an e-commerce-style experience. The Shop page displays product cards in a responsive grid layout with images, names, prices, and "Add to Cart" buttons. The Cart page shows a detailed list of cart items with quantity adjusters and a running total. The Checkout page collects delivery and payment information. The Orders page displays order history with status tracking and a visual timeline for each order.

[FIGURE PLACEHOLDER — Wireframe/mockup of the Customer Portal showing the shop, cart, and order tracking views]

*Caption: Figure 3.11 — GUI Mockup of the Customer Portal showing the product browsing grid, shopping cart, and order tracking timeline.*

<h2>3.4 RESTFUL API DESIGN</h2>

The system exposes a comprehensive suite of RESTful APIs to facilitate communication between the frontend and backend. These endpoints are logically grouped into routes such as `/api/auth` for authentication, `/api/products` for stock management, `/api/orders` for customer workflows, and `/api/purchase-orders` for supplier procurement. All protected routes require a valid JWT token passed in the Authorization header. Rate limiting is applied globally to prevent abuse.

<h2>3.5 MONGODB COLLECTION SCHEMA</h2>

The database is architected using MongoDB collections to store schema-flexible documents. Key collections include **Users** (credentials, roles), **Products** (inventory levels, price, category), **Orders** (customer checkout details, status), **PurchaseOrders** (supplier transactions), and **Movements** (audit logs). Relational integrity is maintained at the application tier using Mongoose `ObjectId` references.

<h2>3.6 TECHNOLOGY STACK SUMMARY</h2>

**Table 3.13: Technology Stack Summary**

| Layer | Technology | Version | Purpose |
|:------|:-----------|:--------|:--------|
| **Frontend Framework** | React.js | 18.x | Component-based UI library for building interactive SPAs |
| **Build Tool** | Vite | 4.x+ | Next-generation frontend build tool with HMR support |
| **Client Routing** | React Router | 6.x | Declarative client-side routing for SPAs |
| **State Management** | React Context API | Built-in | Lightweight global state management (Auth, Cart, Notifications, Theme) |
| **Backend Runtime** | Node.js | 14.x+ | Server-side JavaScript runtime environment |
| **Backend Framework** | Express.js | 4.x | Minimal, flexible web application framework for RESTful APIs |
| **Database** | MongoDB | 4.4+ | Document-oriented NoSQL database |
| **ODM** | Mongoose | 7.x+ | Schema-based MongoDB object data modeling for Node.js |
| **Authentication** | JSON Web Tokens (JWT) | — | Stateless, token-based authentication standard |
| **Password Hashing** | bcryptjs | 2.x+ | Password hashing library with salt generation |
| **Rate Limiting** | express-rate-limit | 6.x+ | Middleware for API request rate limiting |
| **Environment Config** | dotenv | 16.x+ | Module for loading environment variables from `.env` files |
| **CORS** | cors | 2.x+ | Middleware for enabling Cross-Origin Resource Sharing |
| **Version Control** | Git + GitHub | — | Distributed version control and remote repository hosting |

[FIGURE PLACEHOLDER — Technology Stack Overview infographic showing the MERN stack layers with logos and connecting arrows]

*Caption: Figure 3.13 — Technology Stack Overview Diagram illustrating the complete MERN stack composition of StockFlow with supporting libraries and tools at each architectural layer.*

---
<h1 align="center">CHAPTER 4 PROJECT PLANNING</h1>

---

<h2>4.1 SOFTWARE DEVELOPMENT METHODOLOGY: AGILE (SCRUM)</h2>

StockFlow was developed using the **Agile Scrum** methodology, an iterative and incremental software development framework that emphasises adaptability, continuous feedback, and the delivery of working software at the end of each fixed-duration iteration (Sprint). Agile was chosen over traditional waterfall models for the following key reasons:

- **Iterative Feedback:** Short Sprints (1–2 weeks) allowed the team to review working functionality regularly and adjust priorities based on feedback from the project guide.
- **Flexibility:** Requirements such as the customer portal, purchase order payment tracking, and Razorpay integration emerged or were refined during development. Agile's backlog-driven planning accommodated these changes without disrupting the overall project structure.
- **Risk Mitigation:** By delivering a working vertical slice of the application at the end of each Sprint, critical issues (such as JWT role mismatches or MongoDB connection configuration) were identified and resolved early.
- **Team Collaboration:** Daily stand-ups and Sprint reviews maintained team synchronisation and accountability across modules developed in parallel.

**Scrum Roles:**
- **Product Owner:** Project Guide (defines priorities and acceptance criteria)
- **Scrum Master:** Team Lead (facilitates Scrum ceremonies and removes blockers)
- **Development Team:** All four student team members (full-stack responsibilities)

**Sprint Duration:** 1 week per Sprint (7 working days)
**Total Sprints:** 9 Sprints over the project lifecycle

**Table 4.1: Sprint Planning Table**

| Sprint | Duration | Goal | Key Deliverables |
|:------:|:---------|:-----|:----------------|
| 1 | Week 1 | Project Setup & Architecture | Repo init, backend scaffold, MongoDB connection, Express server, React+Vite setup |
| 2 | Week 2 | Authentication Module | User model, register/login/forgot-reset password APIs, JWT middleware, Login/Register pages |
| 3 | Week 3 | Product & Category Modules | Product model, CRUD APIs, Products page, Categories page, SidebarLayout |
| 4 | Week 4 | Supplier & Stock Movement | Supplier model/CRUD, Movement model/CRUD, Suppliers page, StockMovement page |
| 5 | Week 5 | Purchase Order Module | PurchaseOrder model, full PO lifecycle APIs (create, receive, payment, delivery), PurchaseManagement page |
| 6 | Week 6 | Customer Portal & Orders | Order model, customer order APIs, Customer page, CartPage, CartContext, Checkout, OrderPage |
| 7 | Week 7 | Sales, Alerts & Notifications | SalesBilling page, AlertThreshold model, Notification model, NotificationsPanel, ToastNotifications |
| 8 | Week 8 | Reports, Dashboard & Admin | Reports page, Dashboard page (KPIs, charts with Recharts), AdminOrders page, Users page |
| 9 | Week 9 | Testing, Bug Fixes & Polish | Unit/integration testing, bug fixes, UI polish, rate limiting, env config, README, deployment |

[FIGURE PLACEHOLDER — Agile Scrum Sprint cycle diagram showing Product Backlog → Sprint Planning → Sprint (1 week) → Sprint Review → Sprint Retrospective → repeat]

*Caption: Figure 4.1 — Agile Scrum Sprint Cycle adopted for StockFlow development, illustrating the iterative process from backlog refinement through sprint execution and review.*

<h2>4.2 MODULE IDENTIFICATION AND DESCRIPTION</h2>

The StockFlow system is decomposed into **9 functional modules**, each encapsulating a distinct business domain. This decomposition guided the sprint planning, code organisation, and testing strategy.

**Table 4.2: Module Description Table**

| Module No. | Module Name | Description | Primary Files |
|:----------:|:-----------|:------------|:-------------|
| M1 | Authentication & User Management | Handles registration, login, JWT generation, password reset, and user CRUD (Admin only). | `authController.js`, `authRoutes.js`, `userRoutes.js`, `auth.js` middleware, `Login.jsx`, `Register.jsx`, `Users.jsx` |
| M2 | Product Management | Full product lifecycle: add, edit, delete, list with search/filter, low-stock highlighting. | `productController.js`, `productRoutes.js`, `Product.js` model, `Products.jsx` |
| M3 | Category Management | Hierarchical category CRUD with colour and icon support. | `categoryController.js`, `categoryRoutes.js`, `Category.js` model, `Categories.jsx` |
| M4 | Supplier Management | Supplier profile CRUD and performance analytics. | `supplierController.js`, `supplierRoutes.js`, `Supplier.js` model, `Suppliers.jsx` |
| M5 | Stock Movement Tracking | Record and audit inbound/outbound stock movements. | `movementRoutes.js`, `Movement.js` model, `StockMovement.jsx` |
| M6 | Purchase Order Management | Full PO lifecycle: draft, send, receive (partial/full), payment, delivery tracking. | `purchaseOrderController.js`, `purchaseOrderRoutes.js`, `PurchaseOrder.js` model, `PurchaseManagement.jsx` |
| M7 | Customer Order & Cart | Shopping cart, checkout, order placement, status tracking, returns. | `orderController.js`, `orderRoutes.js`, `Order.js` model, `CartContext.jsx`, `CartPage.jsx`, `Checkout.jsx`, `OrderPage.jsx`, `Customer.jsx` |
| M8 | Sales & Billing | Point-of-sale billing interface for SalesStaff. | `SalesBilling.jsx`, `SalesManagement.jsx`, `paymentController.js` |
| M9 | Alerts, Notifications & Reports | Configurable low-stock alerts, in-app notifications, and inventory/sales reports. | `alertController.js`, `alertRoutes.js`, `Notification.js`, `AlertThreshold.js`, `reportController.js`, `Reports.jsx`, `Dashboard.jsx` |

[FIGURE PLACEHOLDER — Module dependency diagram showing M1 (Auth) as the foundation that all other modules depend upon, and the inter-dependencies between M2–M9]

*Caption: Figure 4.2 — Module Dependency Diagram showing Authentication (M1) as the foundational module, with arrows indicating which modules consume data or services from other modules.*

<h2>4.3 TASK BREAKDOWN AND SPRINT SCHEDULE</h2>

The project tasks were divided across the 4 team members over a 9-sprint cycle. Development responsibilities were split into Database/Backend API construction, Frontend React component development, UI/UX design, and System Integration testing. Key milestones included the completion of the Authentication module in Sprint 2, Product/Stock Management in Sprints 3-4, and the robust Purchase Order workflows in Sprints 5-6.

<h2>4.6 RISK MANAGEMENT</h2>

**Table 4.5: Risk Assessment and Mitigation**

| Risk ID | Risk Description | Probability | Impact | Mitigation Strategy |
|:--------|:----------------|:-----------:|:------:|:-------------------|
| R-01 | Team members unfamiliar with MERN stack components (e.g., Mongoose, React Context) | Medium | High | Dedicated learning sprint (Week 1), pair programming sessions, online documentation review |
| R-02 | MongoDB Atlas connectivity issues in development environment | Low | High | Local MongoDB fallback, `.env` example file with clear configuration instructions |
| R-03 | JWT token expiry causing session loss during development | Medium | Medium | Set long expiry during dev, implement token refresh recommendation for production |
| R-04 | Scope creep (e.g., addition of Razorpay integration, PDF export) | High | Medium | Strict sprint backlog management, label features as "stretch goals" until core is complete |
| R-05 | Git merge conflicts due to parallel development on same files | Medium | Medium | Feature-branch strategy (one branch per module), daily pull from `main`, code review before merge |
| R-06 | Inconsistent API response formats breaking frontend | Medium | High | Define standardised response schema early (Week 1), use Postman collections for API contract |
| R-07 | Browser CORS errors blocking frontend–backend communication | Medium | High | Configure `cors()` middleware in `server.js` from Sprint 1 |
| R-08 | Deployment environment differences from local development | Low | Medium | Use `.env.example` for config, document all environment variables, test on a fresh machine |

---

<h1 align="center">CHAPTER 5 DEVELOPMENT</h1>

---

<h2>5.1 CODING STANDARDS AND CONVENTIONS</h2>

Maintaining consistent coding standards across a multi-member development team is critical for code readability, maintainability, and effective collaboration. The StockFlow project adopted the following conventions, enforced through mutual code review during Sprint retrospectives.

<h3>5.1.1 JavaScript / JSX Coding Standards</h3>

**General Rules:**
- All JavaScript files use **ES6+ syntax** exclusively: `const`/`let` (never `var`), arrow functions, template literals, destructuring assignment, spread/rest operators, and `async`/`await` for asynchronous operations.
- Function names use **camelCase** (e.g., `getProductById`, `handleLoginSubmit`).
- React component names and files use **PascalCase** (e.g., `ProductCard`, `SidebarLayout.jsx`).
- Constants and environment-variable-derived values use **UPPER_SNAKE_CASE** (e.g., `JWT_SECRET`, `MONGO_URI`).
- Each file exports a **single primary entity** (one component per `.jsx` file, one controller per controller file).
- All `async` functions are wrapped in `try-catch` blocks to handle errors gracefully and return appropriate HTTP status codes from controllers.

**React-Specific Rules:**
- Functional components are used exclusively; class components are prohibited.
- `useEffect`, `useState`, `useContext`, and `useCallback` hooks are imported individually from `react`.
- API calls are always performed inside `useEffect` hooks or event handler functions, never at the component root level.
- Conditional rendering uses the ternary operator (`condition ? <A /> : <B />`) or short-circuit evaluation (`condition && <A />`).
- Component props are destructured in the function signature for clarity.

**Backend-Specific Rules:**
- All controller functions are `async` and exported as named exports.
- Route handlers pass errors to the next middleware using `next(err)` or return early with `res.status(xxx).json({ msg: '...' })`.
- All database queries use `await` with Mongoose methods (`find()`, `findById()`, `save()`, `findByIdAndUpdate()`).
- Sensitive data (passwords, tokens) is never included in API response bodies.

<h3>5.1.2 CSS Naming Conventions</h3>

- Global styles and design tokens (CSS custom properties) are defined in `frontend/src/index.css`.
- CSS Custom Properties (variables) follow the `--kebab-case` convention (e.g., `--primary-color`, `--danger-color`, `--sidebar-width`).
- Page-specific styles are co-located with their components in separate `.css` files (e.g., `CartPage.css`, `Customer.css`, `PurchaseManagement.css`).
- Class names follow **BEM-inspired kebab-case** naming (e.g., `.product-card`, `.btn-primary`, `.modal-overlay`).
- Inline styles are used sparingly and only for dynamically computed values (e.g., progress bar widths, status badge colours based on data values).

<h3>5.1.3 API Naming Conventions</h3>

All RESTful API endpoints adhere to the following naming conventions:
- **Base path:** `/api/` prefix for all endpoints.
- **Resource names:** Plural nouns in kebab-case (e.g., `/api/products`, `/api/purchase-orders`, `/api/stock-movements`).
- **HTTP Verbs:** Strictly follow REST semantics — `GET` for retrieval, `POST` for creation, `PUT` for full/partial update, `DELETE` for removal.
- **Sub-resources:** Use nested paths for operations on sub-resources (e.g., `POST /api/purchase-orders/:id/payments`, `PUT /api/purchase-orders/:id/status`).
- **Response format:** All responses return a JSON object. Successful responses include the resource data; error responses include a `msg` field with a human-readable error description and an appropriate HTTP status code (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Internal Server Error).

<h2>5.2 DEVELOPMENT ENVIRONMENT SETUP</h2>

<h3>5.2.1 Prerequisites and Tool Installation</h3>

**Table 5.1: Development Tools and Versions**

| Tool | Version | Download Source | Purpose |
|:-----|:--------|:---------------|:--------|
| Node.js | 18.x LTS | https://nodejs.org | JavaScript runtime (backend + build tools) |
| npm | 9.x (bundled with Node) | Bundled with Node.js | Package manager |
| MongoDB Community | 6.x | https://mongodb.com/try/download | Local database server |
| Git | 2.40+ | https://git-scm.com | Version control |
| VS Code | 1.85+ | https://code.visualstudio.com | Primary IDE |
| Postman | 10.x | https://postman.com | API testing |
| MongoDB Compass | 1.40+ | https://mongodb.com/compass | Database GUI viewer |

**Recommended VS Code Extensions:**
- ESLint — JavaScript linting
- Prettier — Code formatting
- Thunder Client — Lightweight API testing within VS Code
- MongoDB for VS Code — Database browsing within IDE
- GitLens — Git blame annotations and history

<h3>5.2.2 Backend Setup</h3>

**Step 1 — Clone the repository:**
```bash
git clone https://github.com/abyyxhek/Stock_Flow.git
cd stock_management_system
```

**Step 2 — Install backend dependencies:**
```bash
cd backend
npm install
```

**Table 5.2: npm Dependencies — Backend (from `package.json`)**

| Package | Version | Purpose |
|:--------|:--------|:--------|
| `express` | ^5.2.1 | Web application framework for Node.js |
| `mongoose` | ^9.1.4 | MongoDB object data modeling library |
| `jsonwebtoken` | ^9.0.3 | JWT generation and verification |
| `bcryptjs` | ^3.0.3 | Password hashing with salt |
| `cors` | ^2.8.6 | Cross-Origin Resource Sharing middleware |
| `dotenv` | ^17.2.4 | Loads environment variables from `.env` file |
| `express-rate-limit` | ^7.1.5 | API rate limiting middleware |
| `nodemailer` | ^8.0.1 | Email sending (password reset emails) |
| `razorpay` | ^2.9.6 | Razorpay payment gateway SDK |
| `crypto` | ^1.0.1 | Cryptographic utilities (password reset tokens) |
| `axios` | ^1.13.6 | HTTP client (for internal service calls) |
| `openai` | ^6.32.0 | OpenAI API client (anomaly detection service) |
| `nodemon` | ^3.0.0 | Dev dependency: auto-restart server on file changes |

**Step 3 — Configure environment variables:**
```bash
# Copy the template file
cp .env.example .env
# Edit .env with actual values
```

**Step 4 — Start the backend server:**
```bash
# Development mode (with auto-reload)
npm run dev
# Production mode
npm start
```
The server starts on `http://localhost:5000` and logs all registered route groups.

<h3>5.2.3 Frontend Setup</h3>

**Step 1 — Install frontend dependencies:**
```bash
cd ../frontend
npm install
```

**Table 5.3: npm Dependencies — Frontend (from `package.json`)**

| Package | Version | Purpose |
|:--------|:--------|:--------|
| `react` | ^18.2.0 | Core React library |
| `react-dom` | ^18.2.0 | React DOM rendering |
| `react-router-dom` | ^6.14.1 | Client-side routing for SPAs |
| `recharts` | ^2.7.2 | Composable chart library for React (Dashboard graphs) |
| `lucide-react` | ^0.263.1 | Lightweight icon library for React |
| `jspdf` | ^4.2.0 | PDF document generation (Reports export) |
| `jspdf-autotable` | ^5.0.7 | Auto-table plugin for jsPDF |
| `@tsparticles/react` | ^3.0.0 | Particle animation effects (Login background) |
| `@tsparticles/slim` | ^3.9.1 | Slim bundle of tsParticles engine |
| `axios` | ^1.4.0 | HTTP client for API requests |
| `vite` | ^4.4.5 | Build tool and dev server |
| `@vitejs/plugin-react` | ^4.0.3 | Vite plugin for React support (JSX transform, HMR) |

**Step 2 — Start the frontend development server:**
```bash
npm run dev
```
The application is accessible at `http://localhost:5173` with Hot Module Replacement enabled.

<h3>5.2.4 Database Configuration</h3>

The backend connects to MongoDB using the connection string specified in the `MONGO_URI` environment variable. The connection is established in `backend/config/db.js`:

```javascript
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1); // Exit process with failure
  }
};

module.exports = connectDB;
```

**For local development**, the MONGO_URI is set to:
```
MONGO_URI=mongodb://localhost:27017/stock_management
```

**For cloud deployment**, MongoDB Atlas provides a connection string in the format:
```
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/stock_management?retryWrites=true&w=majority
```

<h2>5.3 VERSION CONTROL SETUP (GIT & GITHUB)</h2>

<h3>5.3.1 Repository Structure</h3>

The StockFlow project is hosted on GitHub at `https://github.com/abyyxhek/Stock_Flow`. The repository follows a **monorepo** structure containing both the frontend and backend codebases within a single repository:

```
Stock_Flow/                        ← Root repository
├── .git/                          ← Git metadata
├── .gitignore                     ← Ignore rules (node_modules, .env, dist)
├── backend/                       ← Node.js/Express API server
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── services/
│   ├── utils/
│   └── server.js
├── frontend/                      ← React/Vite SPA
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── utils/
│   ├── index.html
│   └── vite.config.js
├── anomaly_detection_service/     ← Optional AI anomaly detection
├── plans/                         ← Feature planning documents
└── README.md
```

**`.gitignore` Rules:**
The `.gitignore` file excludes: `node_modules/` directories (both frontend and backend), `.env` files (to protect secrets), `dist/` (production build output), `*.log` files, and OS-specific files (`.DS_Store`, `Thumbs.db`).

<h3>5.3.2 Branching Strategy</h3>

The team adopted a **Feature Branch Workflow** to enable parallel development without conflicting changes to the `main` branch:

- **`main`** — Protected production branch. Only stable, reviewed code is merged here at the end of each Sprint via Pull Request.
- **`dev`** — Integration branch. Feature branches are merged here first for integration testing before being promoted to `main`.
- **`feature/<module-name>`** — Short-lived branches for individual module development (e.g., `feature/purchase-orders`, `feature/customer-portal`, `feature/auth-module`).
- **`fix/<issue-description>`** — Branches for bug fixes identified during testing (e.g., `fix/jwt-role-mismatch`, `fix/cors-header`).

[FIGURE PLACEHOLDER — Git branching strategy diagram showing main, dev, and multiple feature branches with merge arrows]

*Caption: Figure 5.1 — Git Branching Strategy Diagram illustrating the Feature Branch Workflow used during StockFlow development, with feature branches merging into `dev` for integration testing before promotion to `main`.*

<h3>5.3.3 Commit Message Conventions</h3>

All commit messages follow the **Conventional Commits** specification format:

```
<type>(<scope>): <short description>

[optional body]
[optional footer]
```

**Types used:**
- `feat` — A new feature (e.g., `feat(purchase-orders): add partial receiving endpoint`)
- `fix` — A bug fix (e.g., `fix(auth): handle both x-auth-token and Bearer token formats`)
- `docs` — Documentation changes (e.g., `docs(readme): update installation steps`)
- `style` — CSS/formatting changes (e.g., `style(products): add low-stock row highlight`)
- `refactor` — Code refactoring (e.g., `refactor(controllers): extract common error handler`)
- `test` — Adding or updating tests (e.g., `test(auth): add login endpoint test cases`)
- `chore` — Build/config changes (e.g., `chore: add rate limiting to server.js`)

<h2>5.4 KEY IMPLEMENTATION DETAILS</h2>

<h3>5.4.1 Authentication Middleware</h3>

The `backend/middleware/auth.js` file exports two middleware functions that work in tandem to protect API routes:

**`auth` middleware (JWT Verification):**
```javascript
const auth = function (req, res, next) {
  let token = req.header('x-auth-token');
  const authHeader = req.header('Authorization');
  if (!token && authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1]; // Support both header formats
  }
  if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user || decoded; // Handle both payload formats
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};
```

**`authorize(roles)` middleware (Role-Based Access Control):**
```javascript
const checkRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        msg: `Access denied. Role '${req.user.role}' does not have permission.`
      });
    }
    next();
  };
};
```

**Usage on a protected route:**
```javascript
router.post('/', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), createProduct);
```

[FIGURE PLACEHOLDER — Middleware pipeline flow diagram: Request → auth() → authorize() → Controller Function → Response]

*Caption: Figure 5.2 — Authentication and Authorization Middleware Pipeline showing how each request passes through JWT verification and role checking before reaching the controller function.*

<h3>5.4.2 State Management with React Context API</h3>

StockFlow uses five React Context providers to manage global application state without the overhead of an external library like Redux:

1. **`AuthContext`** — Stores `user` object (id, username, role) and `token`; provides `login()` and `logout()` actions. The `ProtectedRoute` component consumes this context to gate access by role.

2. **`CartContext`** — Manages the shopping cart, storing an array of `{ product, quantity }` items. Provides `addToCart()`, `removeFromCart()`, `updateQuantity()`, `clearCart()`, and computed `cartTotal` values. Persists cart state to `localStorage` for persistence across page refreshes.

3. **`NotificationContext`** — Polls the `/api/alerts` endpoint periodically to fetch unread notifications count and notification list. Provides `markAsRead()` and `clearAll()` actions.

4. **`PurchaseToastContext`** — Manages toast notification queue for purchase operations; provides `showToast(message, type)` action.

5. **`ThemeContext`** — Manages dark/light theme toggle; persists preference to `localStorage`.

[FIGURE PLACEHOLDER — React Context Provider tree diagram showing the nesting order and which components consume which contexts]

*Caption: Figure 5.3 — React Context Provider Hierarchy showing the nesting order of AuthContext, CartContext, NotificationContext, PurchaseToastContext, and ThemeContext, with arrows indicating which page components are consumers.*

<h3>5.4.3 Rate Limiting and Security Configuration</h3>

The `server.js` file configures two rate limiting policies using `express-rate-limit`:

```javascript
// Global: 100 requests per 15-minute window
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { msg: 'Too many requests, please try again later' }
});
app.use(globalLimiter); // Applied to ALL routes

// Auth-specific: stricter 10 requests per 15-minute window
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { msg: 'Too many auth attempts, please try again later' }
});
app.use('/api/auth', authLimiter, require('./routes/authRoutes'));
```

**Additional security measures implemented:**
- **Password hashing:** `bcryptjs.hash(password, 10)` with a salt round factor of 10 before saving any user document.
- **Environment secrets:** `JWT_SECRET` and `MONGO_URI` are never hardcoded; loaded exclusively from `.env` via `dotenv`.
- **CORS configuration:** `cors()` middleware restricts cross-origin requests to the expected frontend origin.
- **Input validation:** Controllers validate required fields and return 400 status with descriptive messages for missing or invalid inputs.
- **Startup validation:** `server.js` checks for required environment variables on startup and exits with an error if any are missing.

---
<h1 align="center">CHAPTER 6 SOFTWARE TESTING</h1>

---

<h2>6.1 TEST PLAN</h2>

<h3>6.1.1 Purpose and Scope</h3>

This chapter documents the testing strategy, test plan, test cases, and results for the StockFlow Stock Management System. The testing effort aims to verify that the system conforms to all functional requirements specified in Chapter 2 and meets the performance, security, and reliability non-functional requirements. Testing was conducted across four levels — Unit, Integration, Functional (System), and Load — following a bottom-up approach aligned with the testing pyramid principle.

[FIGURE PLACEHOLDER — Testing Pyramid diagram with Unit Tests at the base (widest, most numerous), Integration Tests in the middle, and Functional/E2E Tests at the apex (fewest, most comprehensive)]

*Caption: Figure 6.1 — Testing Pyramid for StockFlow illustrating the relative proportion of unit, integration, and functional tests, with unit tests forming the broadest and most cost-effective base.*

<h3>6.1.2 Testing Objectives</h3>

1. Verify that each API endpoint returns the correct HTTP status code and response body for valid and invalid inputs.
2. Confirm that JWT authentication and role-based authorization correctly gate access to protected routes.
3. Validate that business logic (order total calculation, PO balance computation, stock decrement on order placement) operates correctly.
4. Ensure that all UI workflows (login, add product, checkout, update order status) complete without errors.
5. Assess API response times under simulated concurrent user load.
6. Identify, document, and track all defects found during testing.

<h3>6.1.3 Testing Tools</h3>

| Tool | Purpose |
|:-----|:--------|
| **Postman** | Manual API testing for all REST endpoints; collection-based regression testing |
| **Chrome DevTools** | Frontend debugging, network request inspection, console error monitoring |
| **MongoDB Compass** | Database state verification after CRUD operations |
| **Browser (Chrome, Firefox, Edge)** | Cross-browser functional/UI testing |
| **Custom load testing script** | Simulated concurrent requests using `async`/`await` loops in Node.js |

<h2>6.2 TEST SCENARIOS</h2>

**Table 6.1: Test Scenarios Summary**

| Scenario ID | Module | Scenario Description | Test Type |
|:-----------:|:-------|:--------------------|:----------|
| TS-01 | Authentication | User registration and login with valid/invalid credentials | Functional |
| TS-02 | Authentication | JWT token expiry and invalid token rejection | Integration |
| TS-03 | Authentication | Role-based access control denying unauthorized roles | Integration |
| TS-04 | Authentication | Rate limiting blocking excess auth requests | Functional |
| TS-05 | Products | CRUD operations on products by authorized users | Functional |
| TS-06 | Products | Low-stock threshold visual indicator in product list | Functional |
| TS-07 | Categories | Category hierarchy creation and listing | Functional |
| TS-08 | Suppliers | Supplier CRUD and performance retrieval | Functional |
| TS-09 | Stock Movement | Recording In/Out movements and verifying stock quantity update | Integration |
| TS-10 | Purchase Orders | Full PO lifecycle: Draft → Sent → Partially Received → Fully Received | Functional |
| TS-11 | Purchase Orders | Payment recording and balance calculation | Unit |
| TS-12 | Customer Orders | Cart operations: add, update quantity, remove | Functional |
| TS-13 | Customer Orders | Checkout and order creation with stock decrement | Integration |
| TS-14 | Customer Orders | Order status transition and return workflow | Functional |
| TS-15 | Reports | Dashboard KPI data retrieval | Functional |
| TS-16 | Alerts | Low-stock alert trigger and notification creation | Integration |
| TS-17 | Cross-browser | Full login-to-purchase workflow on Chrome, Firefox, Edge | Functional |
| TS-18 | Performance | API response time under 50 concurrent users | Load |

<h2>6.3 TEST CASES</h2>

A comprehensive suite of test cases was executed. Below is a summarized subset of the critical test scenarios validated during the testing phase:

| TC ID | Scenario | Expected Output | Result |
|:-----:|:---------|:----------------|:------:|
| TC-01 | Admin login with valid credentials | 200 OK, JWT returned | Pass |
| TC-02 | Add product without required fields | 400 Bad Request | Pass |
| TC-03 | Customer places order | Stock decremented successfully | Pass |
| TC-04 | Access protected route without token | 401 Unauthorized | Pass |
| TC-05 | Manager generates inventory report | PDF exported successfully | Pass |

<h2>6.5 UNIT TESTING</h2>

Unit testing in StockFlow focuses on testing individual controller functions and utility logic in isolation, primarily conducted using Postman collections.

**Authentication Controller Unit Tests:**
Each function in `authController.js` was tested by sending direct HTTP requests via Postman:
- `registerUser()` — Validated that a new User document is created, password is hashed (verified in MongoDB Compass), and a JWT is returned.
- `loginUser()` — Validated credential verification logic, JWT payload structure (`{user: {id, role}}`), and error messages for invalid credentials.
- `forgotPassword()` — Validated that a crypto reset token is generated, stored in the User document with a 1-hour expiry, and a response is returned (email sending simulated).
- `resetPassword()` — Validated that a valid token allows password update and that an expired token is rejected.

**Purchase Order Controller Unit Tests:**
The `purchaseOrderController.js` `recordPayment()` function logic was unit tested to verify:
- `paidAmount` increments correctly with each payment.
- `balanceAmount = totalAmount - paidAmount` is calculated correctly.
- `paymentStatus` transitions: Pending → Partial → Paid at the appropriate thresholds.

<h2>6.6 INTEGRATION TESTING</h2>

Integration testing verifies that multiple system components interact correctly when combined. The key integration scenarios tested were:

**Test: Order Placement → Stock Decrement**
- **Setup:** A product (ID: PROD-001) with `quantity = 50` is pre-loaded.
- **Action:** A customer places an order for 10 units of PROD-001 via POST `/api/orders`.
- **Verification:** After the order is created (status 201), a GET `/api/products/PROD-001` confirms `quantity` has decremented from 50 to 40.
- **Result:** Stock decrement confirmed.

**Test: Authentication Middleware Chain**
- **Setup:** A valid JWT for a Customer role user.
- **Action:** Send GET `/api/users` (Admin-only route) with the Customer JWT.
- **Verification:** The `auth` middleware passes (token is valid), but the `authorize(['Admin'])` middleware rejects the request with 403 Forbidden.
- **Result:** Middleware chain correctly differentiates authentication from authorization.

**Test: Purchase Order Receive → Product Stock Update**
- **Setup:** A PO for 100 units of product PROD-002 (current stock: 20).
- **Action:** Record full receipt: PUT `/api/purchase-orders/:id/receive` with `receivedQuantity: 100`.
- **Verification:** Product PROD-002's `quantity` increases to 120 in the database.
- **Result:** Stock update on PO receiving confirmed.

**Test: Notification Creation on Low-Stock Alert**
- **Setup:** Product with `quantity = 5`, `minStockLevel = 10`; alert threshold configured for this product.
- **Action:** Alert controller's polling function runs.
- **Verification:** A new Notification document is created for the Admin user with `type="low_stock"`.
- **Result:** Notification triggered correctly.

<h2>6.7 FUNCTIONAL TESTING</h2>

Functional testing verifies that the complete system behaves as specified from an end-user perspective, conducted through manual browser-based testing of the full UI workflow.

**Tested Workflow 1: Admin Full Product Management Cycle**
1. Log in as Admin → Verified redirect to `/dashboard`.
2. Navigate to Products → Product table loads with all items.
3. Click "Add Product" → Modal opens; fill all fields → Click "Save".
4. New product appears in table with correct data.
5. Click "Edit" on the new product → Update price → Save → Price updated in table.
6. Click "Delete" → Confirmation → Product removed from list.
**Result:** All steps passed on Chrome, Firefox, and Edge.

**Tested Workflow 2: Customer Purchase Workflow**
1. Register a new Customer account → Log in → Redirected to `/shop`.
2. Browse products → Click "Add to Cart" on 3 items → Cart count updates to 3.
3. Navigate to Cart → Adjust quantity of one item → Subtotal recalculates.
4. Click "Checkout" → Fill delivery address → Select "Cash on Delivery" → Place Order.
5. Order confirmation shown → Navigate to `/orders` → Order visible with status "Processing".
6. Log in as Admin → Navigate to Admin Orders → Update order to "Confirmed".
7. Log back in as Customer → Order status shows "Confirmed".
**Result:** End-to-end workflow completed successfully.

**Tested Workflow 3: Purchase Order Lifecycle**
1. Log in as PurchaseStaff → Navigate to `/purchase`.
2. Create new PO → Select supplier, add 2 line items → Totals auto-calculated → Save as Draft.
3. Change status to "Sent" → sentDate populates.
4. Record partial receive of item 1 → Status changes to "Partially Received".
5. Record payment of half the total → paidAmount and balanceAmount update correctly.
6. Record full receipt of item 2 → Status becomes "Fully Received".
7. Record final payment → paymentStatus changes to "Paid," balanceAmount = 0.
**Result:** All lifecycle stages verified.

<h2>6.8 LOAD / PERFORMANCE TESTING</h2>

Load testing was conducted to assess system performance under simulated concurrent user load using a custom Node.js script that fires multiple simultaneous `fetch` requests.

**Test Configuration:**
- **Endpoint tested:** GET `/api/products` (most frequently accessed endpoint)
- **Authentication:** Valid Admin JWT pre-generated and reused across all requests
- **Concurrency levels tested:** 10, 25, 50 concurrent requests
- **Iterations per level:** 5 runs; averages recorded

**Table 6.8: Load Testing Results**

| Concurrent Users | Avg. Response Time | Min Response | Max Response | Error Rate | Status |
|:----------------:|:-----------------:|:------------:|:------------:|:---------:|:------:|
| 10 | 68 ms | 41 ms | 112 ms | 0% | Pass |
| 25 | 143 ms | 89 ms | 287 ms | 0% | Pass |
| 50 | 312 ms | 198 ms | 623 ms | 0% | Pass |

**Observation:** All response times remained well below the 500 ms NFR-01 threshold even at 50 concurrent users. No errors were encountered, demonstrating that the Node.js event loop handles concurrent I/O requests effectively at the tested concurrency levels.

<h2>6.9 BUG REPORTING AND DEFECT TRACKING</h2>

All defects identified during testing were logged in a shared defect tracking spreadsheet. Each defect follows a standardised template:

**Table 6.9: Bug Report — Sample Defects**

| Bug ID | Module | Severity | Status | Description | Root Cause | Resolution |
|:------:|:-------|:--------:|:------:|:-----------|:-----------|:-----------|
| BUG-01 | Auth | Critical | Closed | Login with Customer role redirected to `/dashboard` instead of `/shop` | `authController` returned user role in incorrect case (e.g., `"customer"` vs `"Customer"`) | Normalised role casing in controller and frontend redirect logic |
| BUG-02 | Auth | Major | Closed | `x-auth-token` header not accepted by some routes; only Bearer format worked | `auth.js` middleware only checked `Authorization` header | Added fallback logic to check both `x-auth-token` and `Authorization: Bearer` |
| BUG-03 | Products | Minor | Closed | Products page loaded with empty table on first visit despite data in DB | API call in `useEffect` fired before auth token was available in context | Added dependency on `token` in `useEffect` dependency array |
| BUG-04 | Purchase Orders | Major | Closed | `balanceAmount` showed NaN after first payment recorded | `paidAmount` was not initialized properly on new POs | Added `default: 0` to `paidAmount` and `balanceAmount` schema fields |
| BUG-05 | Orders | Minor | Closed | Cart items persisted in localStorage after logout | `logout()` in AuthContext did not call `clearCart()` | Added `clearCart()` call inside the logout action |
| BUG-06 | Reports | Minor | Closed | PDF export generated a blank page | `jsPDF` version incompatibility with `autoTable` plugin | Upgraded `jspdf-autotable` to compatible version |
| BUG-07 | UI | Trivial | Closed | SidebarLayout did not collapse properly on mobile screens below 480px | Missing media query in `index.css` for sidebar width < 480px | Added responsive CSS breakpoint |
| BUG-08 | Auth | Major | Closed | Rate limiter on auth route rejected all requests during development due to global limiter applied first | Global limiter (100 req/15 min) was applied before auth limiter; combined effective limit was too low | Restructured rate limiter application order in `server.js` |

---
<h1 align="center">CHAPTER 7 DEPLOYMENT AND RESULTS</h1>

---

<h2>7.1 DEPLOYMENT STRATEGY</h2>

The StockFlow system follows a **decoupled deployment architecture** where the frontend (React SPA), backend (Node.js/Express API), and database (MongoDB) are deployed independently on separate platforms, each optimised for its resource profile and access patterns. This strategy offers flexibility, cost efficiency, and independent scalability of each tier.

[FIGURE PLACEHOLDER — Deployment Architecture Diagram showing: Browser → Vercel/Netlify (Frontend CDN) → Render/Railway (Backend API on Node.js) → MongoDB Atlas (Cloud DB)]

*Caption: Figure 7.1 — Deployment Architecture Diagram for StockFlow showing the three independently deployed tiers: static frontend on a CDN platform, backend API on a Node.js-compatible PaaS, and MongoDB on MongoDB Atlas.*

<h3>7.1.1 Frontend Deployment</h3>

The React frontend is a static single-page application after being built with Vite. The production build process is initiated with:

```bash
cd frontend
npm run build
```

This command invokes the Vite build pipeline, which:
1. Transpiles all `.jsx` files using Babel (via `@vitejs/plugin-react`).
2. Bundles all JavaScript modules using Rollup (Vite's production bundler).
3. Applies tree-shaking to eliminate unused code from the final bundle.
4. Minifies and compresses JavaScript, CSS, and HTML files.
5. Generates hashed filenames for all assets (enabling long-term browser caching).
6. Outputs the complete static site to the `frontend/dist/` directory.

**Deployment Target:** Vercel or Netlify (recommended for React SPAs)
- **Vercel:** Connect the GitHub repository, set the build command to `npm run build` and output directory to `dist`. Vercel automatically detects the Vite configuration and deploys.
- **Netlify:** Similar Git-based deployment with automatic CI/CD on every push to the `main` branch.

**Environment Variable for Production:** The frontend requires the backend API URL to be configured. In the Vite configuration, the `VITE_API_BASE_URL` environment variable is set to the production backend URL (e.g., `https://stockflow-api.onrender.com`).

**SPA Routing Configuration:** Since React Router handles routing client-side, a server redirect rule must be configured to serve `index.html` for all routes. On Netlify, this is achieved via a `_redirects` file:
```
/*  /index.html  200
```
On Vercel, this is configured in `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

<h3>7.1.2 Backend Deployment</h3>

The Node.js/Express.js backend is deployed as a persistent web service on a Node.js-compatible Platform-as-a-Service (PaaS).

**Deployment Target:** Render (recommended), Railway, or Heroku

**Deployment Steps on Render:**
1. Create a new "Web Service" on Render.com.
2. Connect the GitHub repository and select the `backend/` directory as the root.
3. Set the **Build Command:** `npm install`
4. Set the **Start Command:** `node server.js`
5. Configure all environment variables in the Render dashboard:
   - `MONGO_URI` — MongoDB Atlas connection string
   - `JWT_SECRET` — Strong random secret (minimum 32 characters)
   - `PORT` — Render automatically sets this; Express reads `process.env.PORT`
   - `NODEMAILER_*` — Email service credentials for password reset
   - `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` — Payment gateway credentials

**Table 7.1: Deployment Configuration Summary**

| Component | Platform | URL Pattern | Configuration |
|:---------|:---------|:-----------|:-------------|
| Frontend | Vercel / Netlify | `https://stockflow.vercel.app` | Vite build; SPA redirect rule |
| Backend API | Render / Railway | `https://stockflow-api.onrender.com` | Node.js 18, `node server.js` start |
| Database | MongoDB Atlas | (Internal connection string) | M0 Free Tier cluster, IP allowlist |

**CORS Update for Production:** The `cors()` configuration in `server.js` is updated to specify the production frontend URL as the allowed origin:
```javascript
app.use(cors({
  origin: 'https://stockflow.vercel.app',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'x-auth-token', 'Authorization']
}));
```

<h3>7.1.3 Database Deployment</h3>

The MongoDB database is hosted on **MongoDB Atlas**, MongoDB's fully managed cloud database service, which provides:
- **Automated backups** with point-in-time recovery.
- **Built-in monitoring** with real-time performance metrics.
- **Network security** via IP Access List (whitelist) configuration.
- **Compass GUI access** for remote database administration.
- **Global distribution** with multi-region cluster support (available in paid tiers).

**Setup Steps:**
1. Create a MongoDB Atlas account and a new project.
2. Create a free M0 cluster (512 MB storage, shared infrastructure).
3. Create a database user with read/write privileges on the `stock_management` database.
4. Add the backend server's IP address (or `0.0.0.0/0` for development) to the IP Access List.
5. Copy the connection string and set it as `MONGO_URI` in the backend environment.

<h2>7.2 TEST RUN</h2>

Before deploying, a final integration test run was conducted on the local development environment to verify the complete system functions correctly end-to-end.

**Table 7.2: Test Run — Summary of Results**

| Test Area | Tests Executed | Passed | Failed | Pass Rate |
|:----------|:-------------:|:------:|:------:|:---------:|
| User Authentication | 10 | 10 | 0 | 100% |
| Product Management | 7 | 7 | 0 | 100% |
| Order Processing | 7 | 7 | 0 | 100% |
| Purchase Orders | 5 | 5 | 0 | 100% |
| Supplier Management | 4 | 4 | 0 | 100% |
| Stock Movement | 3 | 3 | 0 | 100% |
| Reports & Dashboard | 3 | 3 | 0 | 100% |
| Alerts & Notifications | 2 | 2 | 0 | 100% |
| Cross-browser (Chrome, Firefox, Edge) | 3 | 3 | 0 | 100% |
| Load Testing (50 concurrent users) | 1 | 1 | 0 | 100% |
| **Total** | **45** | **45** | **0** | **100%** |

<h2>7.3 RESULTS AND SCREENSHOTS</h2>

<h3>7.3.1 Login Page</h3>

The Login Page presents a glassmorphism-styled authentication card centered on a dynamic particle-animated background. Fields for Username and Password are prominently displayed with clearly labeled links for "Forgot Password," "Register," and "Customer Register." The submit button provides loading-state feedback during authentication.

[FIGURE PLACEHOLDER — Screenshot of the StockFlow Login Page]

*Caption: Figure 7.2 — Screenshot of the StockFlow Login Page showing the glassmorphism-styled authentication card with particle animation background, username/password fields, and navigation links.*

<h3>7.3.2 Admin Dashboard</h3>

The Admin Dashboard presents a comprehensive operational overview with four color-coded KPI cards (Total Products, Total Orders, Total Revenue, Low Stock Items), interactive charts (sales trend line chart, stock distribution by category), and a recent activity section. The responsive SidebarLayout provides navigation to all admin modules.

[FIGURE PLACEHOLDER — Screenshot of the Admin Dashboard]

*Caption: Figure 7.3 — Screenshot of the Admin Dashboard displaying KPI summary cards with live data from MongoDB, Recharts-powered analytics charts, and the responsive sidebar navigation.*

<h3>7.3.3 Product Management Page</h3>

The Products Page displays all stock items in a data-rich table with search and category filter controls. Products at or below their minimum stock level are highlighted with a warning badge. The "Add Product" and "Edit" modals provide a clean, form-based data entry experience with dropdown selectors for Category and Supplier.

[FIGURE PLACEHOLDER — Screenshot of the Product Management Page]

*Caption: Figure 7.4 — Screenshot of the Product Management Page showing the filterable product table with low-stock warning indicators and the product add/edit modal form.*

<h3>7.3.4 Stock Movement Tracking</h3>

The Stock Movement Page provides a chronological log of all inventory In/Out transactions, with filter controls by movement type and date range. Each record displays the product name, movement type (colour-coded), quantity changed, the user who recorded it, and the timestamp.

[FIGURE PLACEHOLDER — Screenshot of the Stock Movement Page]

*Caption: Figure 7.5 — Screenshot of the Stock Movement Tracking page showing the auditable ledger of inbound and outbound inventory transactions with type-coded visual indicators.*

<h3>7.3.5 Purchase Order Management</h3>

The Purchase Management Page presents a feature-rich interface with a statistical summary at the top (Total POs, Pending Value, Received Value), a filterable PO list table with status badges, and a detailed PO view with line items, receiving controls, payment recording panel, and delivery tracking section.

[FIGURE PLACEHOLDER — Screenshot of the Purchase Order Management Page]

*Caption: Figure 7.6 — Screenshot of the Purchase Order Management Module showing the PO statistics header, the status-filtered PO list, and the expanded detail view with payment tracking sub-section.*

<h3>7.3.6 Sales Billing Interface</h3>

The Sales Billing Page provides a dual-panel POS interface. The left panel contains a product search and browsing area with inventory-level indicators. The right panel displays the current transaction with selected items, adjustable quantities, a running total, and the payment processing controls.

[FIGURE PLACEHOLDER — Screenshot of the Sales Billing Page]

*Caption: Figure 7.7 — Screenshot of the Sales Billing Interface showing the dual-panel point-of-sale layout with product browser on the left and active transaction summary on the right.*

<h3>7.3.7 Reports and Analytics</h3>

The Reports Page provides filterable inventory summary reports showing total product count, total stock value, and categorized low-stock items visualised in a table with export options. A date range picker allows generating reports for specific periods. The "Export PDF" button invokes jsPDF to generate a formatted report document.

[FIGURE PLACEHOLDER — Screenshot of the Reports Page]

*Caption: Figure 7.8 — Screenshot of the Reports and Analytics Page showing the filterable inventory summary, total stock value calculation, low-stock item table, and PDF export functionality.*

<h3>7.3.8 Customer Portal</h3>

The Customer Portal presents a clean e-commerce product browsing experience with product cards in a responsive grid, category filter chips, a persistent cart sidebar accessible from the navigation bar, and a multi-step checkout flow. The Orders section displays order history cards with a colour-coded status badge and an expandable timeline showing each status transition with its timestamp.

[FIGURE PLACEHOLDER — Screenshot of the Customer Portal Shop and Order Tracking screens]

*Caption: Figure 7.9 — Screenshots of the Customer Portal showing the product browsing grid with the cart sidebar expanded (left) and the order tracking view with status timeline (right).*

<h2>7.4 FUTURE ENHANCEMENTS</h2>

The following enhancements have been identified for future development iterations:

1. **Live Payment Gateway Integration:** Fully integrate Razorpay (SDK already included) for real-time payment processing with UPI, Card, and Net Banking on the customer checkout page.

2. **Email Notification System:** Leverage the already-installed `nodemailer` package to send email notifications to customers on order status changes and to admins on low-stock alerts.

3. **AI-Powered Demand Forecasting:** The project directory already contains an `anomaly_detection_service/` and the `openai` SDK is installed. Future work includes integrating GPT-based demand forecasting and inventory anomaly detection.

4. **Barcode / QR Code Scanning:** Integrate a barcode scanning library to enable quicker product lookup and stock movement recording during warehouse operations.

5. **Multi-Warehouse Support:** Extend the data model to support inventory tracking across multiple physical locations, with location-aware stock queries.

6. **Progressive Web App (PWA):** Convert the React SPA into a PWA using a service worker and Web App Manifest, enabling offline capability and installability on mobile devices.

7. **Advanced Analytics Dashboard:** Integrate more sophisticated Recharts visualisations — cohort analysis, sales forecasting curves, supplier delivery performance trends — to support strategic decision-making.

8. **Role-Based Dashboard Customisation:** Allow each user role to customise their dashboard widget layout and KPI preferences.

<h2>7.5 CONCLUSION</h2>

The StockFlow Stock Management System has been successfully designed, developed, tested, and prepared for deployment as a comprehensive, full-stack web application built on the MERN technology stack. The project addressed all the functional requirements specified in the SRS document — from secure JWT-based multi-role authentication to a complete purchase order management lifecycle, a customer-facing e-commerce portal, configurable low-stock alert systems, and detailed analytics reporting.

The adoption of Agile Scrum methodology ensured iterative, feedback-driven development over nine one-week sprints, enabling the team to accommodate evolving requirements while maintaining a stable, working codebase at all times. The RESTful API design, Mongoose-based schema definitions, and React Context-based state management collectively demonstrate industry-standard software engineering practices applied to a real-world business problem.

The comprehensive testing phase — spanning unit, integration, functional, and load testing — achieved a 100% pass rate across 45 executed test cases, validating the system's correctness, security, and performance characteristics. All eight defects identified during testing were diagnosed, resolved, and re-tested to closure.

StockFlow demonstrates that modern open-source technologies, when combined with sound engineering principles and disciplined project management, can produce enterprise-grade software solutions that are feature-rich, performant, secure, and maintainable. The system stands as a capable, production-ready inventory management platform suitable for deployment in small-to-medium enterprises, with a clear roadmap of enhancements for future development.

---

<h1 align="center">REFERENCES / BIBLIOGRAPHY</h1>

---

1. **Banker, K., Bakkum, P., Verch, S., Garrett, D., & Hawkins, T.** (2016). *MongoDB in Action* (2nd ed.). Manning Publications.

2. **Brown, E.** (2019). *Web Development with Node and Express: Leveraging the JavaScript Stack* (2nd ed.). O'Reilly Media.

3. **Chodorow, K.** (2013). *MongoDB: The Definitive Guide*. O'Reilly Media.

4. **Fielding, R. T.** (2000). *Architectural Styles and the Design of Network-based Software Architectures* (Doctoral dissertation). University of California, Irvine.

5. **Harris, F. W.** (1913). How many parts to make at once. *Factory, The Magazine of Management*, 10(2), 135–136.

6. **IEEE. (1998).** *IEEE Recommended Practice for Software Requirements Specifications (IEEE Std 830-1998)*. IEEE Computer Society.

7. **Jacobs, F. R., & Weston, F. C., Jr.** (2007). Enterprise resource planning (ERP) — A brief history. *Journal of Operations Management*, 25(2), 357–363.

8. **Kumar, S., & Suresh, N.** (2009). *Operations Management*. New Age International Publishers.

9. **Meta Open Source.** (2023). *React — A JavaScript library for building user interfaces*. Retrieved from https://react.dev

10. **MongoDB, Inc.** (2024). *MongoDB Manual: Introduction*. Retrieved from https://www.mongodb.com/docs/manual

11. **Muller, M.** (2011). *Essentials of Inventory Management* (2nd ed.). AMACOM.

12. **OpenJS Foundation.** (2024). *Express.js — Fast, unopinionated, minimalist web framework for Node.js*. Retrieved from https://expressjs.com

13. **OpenJS Foundation.** (2024). *Node.js Documentation*. Retrieved from https://nodejs.org/docs

14. **Pressman, R., & Maxim, B.** (2020). *Software Engineering: A Practitioner's Approach* (9th ed.). McGraw-Hill Education.

15. **Sommerville, I.** (2016). *Software Engineering* (10th ed.). Pearson Education.

16. **Subramanian, V.** (2019). *Pro MERN Stack: Full Stack Web App Development with Mongo, Express, React, and Node* (2nd ed.). Apress.

17. **Vitejs.** (2024). *Vite — Next Generation Frontend Tooling*. Retrieved from https://vitejs.dev

18. **Wild, T.** (2017). *Best Practice in Inventory Management* (3rd ed.). Routledge.

19. **GitHub Repository.** StockFlow — Stock Management System. Retrieved from https://github.com/abyyxhek/Stock_Flow

---

*End of Report*
