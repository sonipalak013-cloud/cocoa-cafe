# Cocoa Cafe Backend API

## Setup Instructions

### 1. Install Dependencies
```bash
cd server
npm install
```

### 2. Configure Environment
Create a `.env` file in the server directory:
```bash
cp .env.example .env
```

Edit `.env` with your actual values:
- `MONGODB_URI`: Your MongoDB connection string
- `JWT_SECRET`: A secure random string for JWT tokens
- `FRONTEND_URL`: Your frontend URL (for CORS)

### 3. Start MongoDB
Make sure MongoDB is running locally or use MongoDB Atlas

### 4. Run the Server
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify` - Verify token

### Orders
- `POST /api/orders` - Create order (requires auth)
- `GET /api/orders/my-orders` - Get user's orders (requires auth)
- `GET /api/orders/:id` - Get single order (requires auth)
- `PATCH /api/orders/:id/status` - Update order status

### Menu
- `GET /api/menu` - Get all menu items
- `GET /api/menu/category/:category` - Get items by category
- `GET /api/menu/search?q=query` - Search menu items

### Users
- `GET /api/users/profile` - Get user profile (requires auth)
- `PATCH /api/users/profile` - Update profile (requires auth)
- `GET /api/users/favorites` - Get favorites (requires auth)
- `POST /api/users/favorites` - Add to favorites (requires auth)
- `DELETE /api/users/favorites/:itemId` - Remove from favorites (requires auth)

### Health Check
- `GET /api/health` - Server health check

## MongoDB Atlas Setup (Production)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster (free tier available)
3. Whitelist your IP or allow access from anywhere
4. Create database user with username/password
5. Get connection string and update in `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cocoa-cafe
   ```

## Deployment

### Heroku
```bash
heroku create cocoa-cafe-api
heroku config:set MONGODB_URI=your_mongo_uri
heroku config:set JWT_SECRET=your_secret
git push heroku main
```

### Vercel
Create `vercel.json`:
```json
{
  "version": 2,
  "builds": [{ "src": "server.js", "use": "@vercel/node" }],
  "routes": [{ "src": "/(.*)", "dest": "/server.js" }]
}
```

Then deploy:
```bash
vercel
```

## Tech Stack
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs for password hashing
- CORS enabled
