# 🍽️ Cocoa Cafe - Full Stack Restaurant Website

A premium restaurant ordering website with React frontend and Node.js/Express/MongoDB backend.

## Features

- 🛒 Shopping Cart with real-time updates
- 🔐 JWT Authentication (Login/Register)
- ❤️ Favorites system with backend persistence
- 📦 Order management with status tracking
- 🌙 Dark mode toggle
- 📱 Fully responsive design
- ✨ Premium UI with animations
- 🎨 Beautiful gradient designs
- 🔍 Search and filter menu
- 💳 Multiple payment methods (COD/Online)

## Tech Stack

### Frontend
- React 18 + Vite
- CSS3 with animations
- Fetch API for HTTP requests
- LocalStorage for cart persistence

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT authentication
- bcrypt for password hashing
- RESTful API architecture

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)

### 1. Clone the repository
```bash
git clone <repository-url>
cd restaurant-ui
```

### 2. Setup Backend
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

Backend runs on `http://localhost:5000`

### 3. Setup Frontend
```bash
# From project root
npm install
cp .env.example .env
# Edit .env if backend URL is different
npm run dev
```

Frontend runs on `http://localhost:5173`

## Environment Variables

### Backend (.env in server/)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/cocoa-cafe
JWT_SECRET=your-secure-secret-key
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env in root)
```
VITE_API_URL=http://localhost:5000/api
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify` - Verify token

### Orders
- `POST /api/orders` - Create order (requires auth)
- `GET /api/orders/my-orders` - Get user's orders (requires auth)
- `GET /api/orders/:id` - Get single order (requires auth)

### Menu
- `GET /api/menu` - Get all menu items
- `GET /api/menu/category/:category` - Filter by category
- `GET /api/menu/search?q=query` - Search menu

### Users
- `GET /api/users/profile` - Get user profile (requires auth)
- `PATCH /api/users/profile` - Update profile (requires auth)
- `GET /api/users/favorites` - Get favorites (requires auth)
- `POST /api/users/favorites` - Add to favorites (requires auth)
- `DELETE /api/users/favorites/:itemId` - Remove from favorites (requires auth)

## Database Setup

### MongoDB Atlas (Free Cloud Option)
1. Create account at mongodb.com/cloud/atlas
2. Create new cluster (free tier M0)
3. Whitelist IP address (or allow from anywhere)
4. Create database user
5. Get connection string
6. Update MONGODB_URI in backend .env

## Deployment

### Backend (Heroku/Railway)
1. Create account and new project
2. Connect repository
3. Add environment variables
4. Deploy

### Frontend (Vercel/Netlify)
1. Connect repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variable: `VITE_API_URL`
5. Deploy

## Project Structure

```
restaurant-ui/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── Menu.jsx
│   │   ├── Menu.css
│   │   ├── MenuItem.jsx
│   │   ├── MenuItem.css
│   │   ├── Cart.jsx
│   │   └── Cart.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Technologies Used

- React 18
- Vite
- CSS3 with Gradients & Animations
- ES6+ JavaScript

## Customization

You can customize the menu items by editing the `menuData` array in `src/components/Menu.jsx`.

Enjoy your restaurant app! 🎉
