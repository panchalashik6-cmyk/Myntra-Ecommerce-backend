# Myntra Ecommerce - Product Page + Backend

## Features

- Existing login/signup/OTP flow preserved
- JWT authentication
- MongoDB product collection
- Product list from backend
- Product details page
- Product image gallery
- Size selection
- Quantity selection
- Add to Bag
- Cart page
- Search API
- Category API
- Protected product CRUD APIs
- Demo seed API

## Backend

```bash
cd backend
npm install
npm start
```

Backend runs on:

`http://localhost:8080`

Then open this once:

`http://localhost:8080/products/seed`

This inserts 6 demo products into MongoDB.

## Frontend

Open another terminal:

```bash
cd frontend/myapp
npm install
npm start
```

Frontend:

`http://localhost:3000`

## MongoDB

MongoDB must be running locally.

Database:
`myntra`

## backend/.env

```env
PORT=8080
MONGO_URI=mongodb://localhost:27017/myntra
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-16-character-gmail-app-password
JWT_SECRET=myntra-secret-key
```

Use a Gmail App Password for OTP email, not the normal Gmail password.

## Product API

GET `/products`

GET `/products?category=men`

GET `/products?search=shirt`

GET `/products/:id`

POST `/products` - Bearer token required

PUT `/products/:id` - Bearer token required

DELETE `/products/:id` - Bearer token required

GET `/products/seed`

## Flow

Home -> Category -> Product Listing -> Product Details -> Size -> Add to Bag -> Cart

Product master data is stored in MongoDB and fetched through Express/Node.js.
Cart data is currently stored in localStorage.
