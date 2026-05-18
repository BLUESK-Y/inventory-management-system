# Inventory Management System

A simple backend-only Inventory Management System built with Node.js and Express.

## Tech Stack
- Node.js
- Express.js
- dotenv
- cors
- nodemon

## Folder Structure
inventory-backend/
├── index.js
├── controllers/
│   └── inventoryController.js
├── routes/
│   └── inventoryRoutes.js
├── middleware/
│   ├── validation.js
│   └── errorHandler.js
├── model/
│   └── inventoryData.js
├── .env
├── .gitignore
└── README.md

## Setup & Run

```bash
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/inventory | Get all items |
| GET | /api/inventory/:id | Get single item |
| POST | /api/inventory | Add new item |
| PUT | /api/inventory/:id | Update item |
| DELETE | /api/inventory/:id | Delete item |

## Query Options

| Query | Example | Description |
|-------|---------|-------------|
| category | /api/inventory?category=Electronics | Filter by category |
| quantity | /api/inventory?quantity=20 | Filter by quantity |
| search | /api/inventory?search=laptop | Search by name |

## Sample Request Body (POST/PUT)

```json
{
  "name": "Keyboard",
  "category": "Electronics",
  "quantity": 30,
  "price": 1500
}
```