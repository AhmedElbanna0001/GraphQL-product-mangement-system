# GraphQL Product Management Exercise

A simple GraphQL exercise project for managing products stored in an in-memory JavaScript array. This project demonstrates core GraphQL concepts such as schema definition, object types, queries, mutations, and basic CRUD-style operations without using a database.

## Features

- In-memory product data storage
- GraphQL schema using `GraphQLObjectType`
- Product type definition
- Query all products
- Query a single product by ID
- Add a new product
- Update an existing product
- Express server with a `/graphql` endpoint
- Beginner-friendly GraphQL API structure

## Tech Stack

- Node.js
- Express
- GraphQL
- graphql-http
- Ruru GraphQL IDE

## Project Structure

```text
.
├── data.js          # In-memory products array
├── index.js         # Express server and GraphQL endpoint setup
├── schema.js        # GraphQL schema, types, queries, and mutations
├── package.json     # Project metadata, scripts, and dependencies
└── .gitignore       # Files and folders ignored by Git
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Server

The project currently uses the `test` script to start the server:

```bash
npm test
```

The server will run on:

```text
http://localhost:3000
```

The GraphQL endpoint is available at:

```text
http://localhost:3000/graphql
```

### 3. Open GraphQL Playground Using Ruru

You can use Ruru to test the GraphQL API:

```bash
npx ruru -SP -p 4000 -e http://localhost:3000/graphql
```

Then open:

```text
http://localhost:4000
```

## GraphQL Schema Overview

### Product Type

Each product has the following fields:

| Field | Type | Description |
|---|---|---|
| `id` | `ID` | Unique product identifier |
| `name` | `String` | Product name |
| `price` | `Int` | Product price |
| `categoryId` | `Int` | Product category identifier |

### Available Queries

| Query | Description |
|---|---|
| `getProducts` | Returns all products |
| `getProductByID(id: ID!)` | Returns a single product by ID |

### Available Mutations

| Mutation | Description |
|---|---|
| `addProduct(name: String!, price: Int!, categoryId: Int!)` | Adds a new product |
| `updateProductByID(id: ID!, name: String, price: Int, categoryId: Int)` | Updates an existing product by ID |

## Example GraphQL Queries & Mutations

### Get All Products

```graphql
query {
  getProducts {
    id
    name
    price
    categoryId
  }
}
```

Expected output:

```json
{
  "data": {
    "getProducts": [
      {
        "id": "1",
        "name": "iPhone 14",
        "price": 999,
        "categoryId": 1
      },
      {
        "id": "2",
        "name": "Samsung Galaxy S22",
        "price": 899,
        "categoryId": 1
      },
      {
        "id": "3",
        "name": "MacBook Pro",
        "price": 1999,
        "categoryId": 2
      }
    ]
  }
}
```

### Get Product by ID

```graphql
query {
  getProductByID(id: "1") {
    id
    name
    price
    categoryId
  }
}
```

Expected output:

```json
{
  "data": {
    "getProductByID": {
      "id": "1",
      "name": "iPhone 14",
      "price": 999,
      "categoryId": 1
    }
  }
}
```

### Add a Product

```graphql
mutation {
  addProduct(name: "Dell XPS 13", price: 1299, categoryId: 2) {
    id
    name
    price
    categoryId
  }
}
```

Expected output:

```json
{
  "data": {
    "addProduct": {
      "id": "4",
      "name": "Dell XPS 13",
      "price": 1299,
      "categoryId": 2
    }
  }
}
```

### Update a Product

```graphql
mutation {
  updateProductByID(id: "1", name: "iPhone 15", price: 1099, categoryId: 1) {
    id
    name
    price
    categoryId
  }
}
```

Expected output:

```json
{
  "data": {
    "updateProductByID": {
      "id": "1",
      "name": "iPhone 15",
      "price": 1099,
      "categoryId": 1
    }
  }
}
```

### Query After Updating

```graphql
query {
  getProductByID(id: "1") {
    id
    name
    price
    categoryId
  }
}
```

Expected output:

```json
{
  "data": {
    "getProductByID": {
      "id": "1",
      "name": "iPhone 15",
      "price": 1099,
      "categoryId": 1
    }
  }
}
```

## Notes / Limitations

- Product data is stored in memory inside `data.js`.
- Data resets to the original values whenever the server restarts.
- No database is used in this project.
- Delete functionality is not currently implemented.
- `updateProductByID` expects a valid product ID. Updating a non-existing product may cause an error.
