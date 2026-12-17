# GenX Computers

A computer retail project with a React/Vite frontend and an Express/MongoDB API.

## Repository layout

- `Gen-X-frontend/` — React application built with Vite.
- `GenX-Computers/` — Express API for users, products, and orders.

## Frontend

```powershell
cd Gen-X-frontend
npm install
npm run dev
```

The frontend development server prints its local URL when it starts. Run `npm run build` to create a production build or `npm run lint` to check the source.

## Backend

Create `GenX-Computers/.env` with a MongoDB connection string:

```env
MONGO_URI=mongodb://127.0.0.1:27017/genx-computers
```

Then start the API:

```powershell
cd GenX-Computers
npm install
npm start
```

The API listens on port `3000` and connects to MongoDB using `MONGO_URI`.

## API routes

- `POST /api/users` — create a user
- `POST /api/users/login` — log in
- `GET /api/products` — list products
- `GET /api/products/:productId` — retrieve a product
- `POST /api/products` — create a product
- `PUT /api/products/:productId` — update a product
- `DELETE /api/products/:productId` — delete a product
- `POST /api/orders` — create an order
