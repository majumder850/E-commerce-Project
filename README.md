# Denims FX — E-commerce Frontend

A React and React Bootstrap storefront with product categories, product detail pages, account registration/login, and a shopping cart connected to the companion Express API.

## Features

- Browse product categories and product details.
- Register and log in through the e-commerce backend.
- Store the JWT for the current browser session and attach it to protected API requests.
- Add products to a user-specific cart, update quantities, and remove items.
- Enter a delivery address and place Cash on Delivery orders.
- Protect the cart/checkout route from unauthenticated visitors.

## Technology

- React 18
- React Router 6
- React Bootstrap / Bootstrap 5
- Axios
- Formik

## Run Locally

**Requirements:** Node.js and npm.

```bash
git clone https://github.com/majumder850/E-commerce-Project.git
cd E-commerce-Project
npm install
```

Create a `.env` file from `.env.example`:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm start
```

The React development server runs at http://localhost:3000.

## Start the Backend

In a separate terminal, clone and start [the backend repository](https://github.com/majumder850/e-commerce-back-end). Configure its `MONGODB`, `JWT_SECRET`, and `CLIENT_ORIGIN=http://localhost:3000` environment variables before starting it.

## Import the Existing Product Catalogue

The product browsing pages currently use the catalogue in `src/Components/Product/Product.json`. The backend cart stores MongoDB product IDs, so import this catalogue into the backend database once before adding products to the cart.

With both repositories cloned next to each other:

```bash
cd e-commerce-back-end
npm install
npm run import:catalog -- ../E-commerce-Project/src/Components/Product/Product.json
```

The importer creates/updates categories and products. Product records are named using the category and item name, so the product detail page can find the matching database product.

## Checkout Notes

- The cart and checkout require a logged-in account.
- Checkout currently supports **Cash on Delivery only**.
- The backend calculates order totals from its own product records; the browser does not submit prices or totals.
- This project does not collect or process credit-card details.

## Deployment

Set `REACT_APP_API_URL` in the frontend hosting environment to the deployed backend API URL ending in `/api`. Set the backend `CLIENT_ORIGIN` to the exact deployed frontend origin.

## Author

**Debojyoti Majumder** · [GitHub](https://github.com/majumder850)
