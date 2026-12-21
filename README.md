# ShopVista – Seller Dashboard

A responsive seller dashboard built with **React and Vite**.  
The project provides a modern interface for managing products, orders, customers, analytics, payouts, and account settings.

> Note: Some features in this project are implemented for UI and demonstration purposes only. They are currently visual and do not have real functionality. Data is loaded from the public [DummyJSON](https://dummyjson.com) API.

## 🔗 Live Demo

**[View the live demo](https://sina-init.github.io/shopvista/)**

## 🚀 Features

- 📊 Dashboard overview
- 📦 Product management
- 🛍️ Order management with status filters
- 👥 Customer management
- 📈 Analytics and sales charts
- 💰 Payout management
- ⚙️ Account, store, and security settings
- 🔎 Product, order, and customer search
- 📱 Responsive layout for different screen sizes
- 🧩 Reusable React components
- 🧭 Client-side routing with React Router

## 🛠️ Technologies

- **React**
- **Vite**
- **React Router**
- **Bootstrap**
- **Recharts**
- **CSS Modules**
- **JavaScript (ES6+)**
- **DummyJSON API**

## 📁 Project Structure

```text
src/
├── assets/
│   └── svg/
├── components/
│   ├── layout/
│   │   ├── header/
│   │   └── sidebar/
│   └── pages/
│       ├── Dashboard/
│       ├── Orders/
│       ├── Products/
│       ├── analytics/
│       ├── Payouts/
│       ├── Customers/
│       └── Settings/
├── App.jsx
└── index.css
```

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/Sina-init/shopvista.git
```

Navigate to the project directory:

```bash
cd shopvista
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at the local address provided by Vite.

## 📦 Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 📱 Responsive Design

The dashboard is designed to work across different screen sizes, including:

- Desktop
- Tablet
- Mobile

Responsive layouts are implemented using Bootstrap's grid, CSS media queries, and flexible component layouts. Tables scroll horizontally on small screens.

## 📊 Charts & Analytics

The analytics section uses **Recharts** to display visual data such as:

- Sales categories
- Traffic sources
- Sales performance
- Earnings trend

## 🧩 Component Architecture

The project is organized into reusable components and page-specific components.

Shared layout components such as the **Header** and **Sidebar** are separated from individual dashboard pages to make the application easier to maintain and extend.

## 🎯 Purpose

This project was created as a **React frontend project** to practice:

- React component architecture
- React Router
- Responsive web design
- CSS Modules
- Data visualization
- Reusable UI components
- Fetching data from a REST API


## 🔮 Future Improvements

- Connecting the dashboard to a real backend API
- Adding authentication
- Adding real-time data
- Implementing CRUD operations with a backend
- Adding dark mode
- Improving accessibility
- Adding automated tests