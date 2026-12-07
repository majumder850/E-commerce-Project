# E-commerce Project — React Frontend

A React-based online shopping interface with product browsing, category navigation, account screens, and a shopping/cart flow. This repository contains the frontend application.

## Features

- Home page with promotional carousel and site navigation.
- Product category pages with subcategory and product-detail routes.
- Separate sections for New, Best, and Flat product collections.
- Login and registration forms with Formik validation.
- About and Contact pages.
- Cart / checkout interface and responsive layout components.
- React Router navigation and Bootstrap-based UI components.

> **Project status:** This is a learning / portfolio frontend. The checkout screen currently displays a demo confirmation; it does not process a real card payment. Do not enter real payment details.

## Technology

- React 18
- React Router 6
- React Bootstrap and Bootstrap 5
- Redux
- Formik
- Axios
- React Toastify
- Font Awesome / React Icons

## Run Locally

**Requirements:** Node.js and npm.

```bash
git clone https://github.com/majumder850/E-commerce-Project.git
cd E-commerce-Project
npm install
npm start
```

Open http://localhost:3000 in your browser.

Create a production build:

```bash
npm run build
```

Run the available test suite:

```bash
npm test
```

## Related Backend

The separate Express and MongoDB API project is available here:

[ E-commerce Backend Repository ](https://github.com/majumder850/e-commerce-back-end)

The frontend's login and registration components currently reference a legacy hosted authentication endpoint. Review and configure those API calls before treating the frontend and backend as one integrated deployment.

## Repository

[majumder850/E-commerce-Project](https://github.com/majumder850/E-commerce-Project)
