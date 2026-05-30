# Aesthetic Empire | Database Architecture & Structure

## Tech Stack
- Frontend: React + Vite + TailwindCSS + Framer Motion
- Backend: Node.js + Express
- Database: MongoDB (Designed for scaling to 10,000+ products)

## Database Collections (Schemas)

### 1. Users
- `_id`: ObjectId
- `name`: String (Required)
- `email`: String (Required, Unique)
- `passwordHash`: String
- `role`: String (Enum: ['user', 'admin'], default: 'user')
- `phone`: String
- `address`: Object { street, city, state, zip, country }
- `wishlist`: Array of ObjectIds (Ref: Products)
- `createdAt`: Date
- `updatedAt`: Date

### 2. Products (Posters)
- `_id`: ObjectId
- `title`: String (Required, Indexed for search)
- `slug`: String (Unique, for SEO URLs)
- `description`: String
- `basePrice`: Number (Required)
- `category`: String (Enum: ['Anime', 'Gaming', 'Movies', 'Cars', 'Sports', 'Music', 'Motivational', 'Abstract', 'Trending', 'Custom'])
- `tags`: Array of Strings
- `images`: Array of Strings (URLs to AWS S3/Cloudinary)
- `sizes`: Array of Objects [{ size: 'A6', priceMultiplier: 1 }, { size: 'A5', priceMultiplier: 1.5 }, { size: 'A4', priceMultiplier: 2 }, { size: 'A3', priceMultiplier: 3 }]
- `stock`: Number (default: -1 for Print-on-Demand)
- `isBestSeller`: Boolean
- `isNewArrival`: Boolean
- `ratings`: { average: Number, count: Number }
- `createdAt`: Date

### 3. Orders
- `_id`: ObjectId
- `user`: ObjectId (Ref: Users)
- `orderItems`: Array of Objects [{ product: ObjectId, name: String, qty: Number, image: String, price: Number, size: String }]
- `shippingAddress`: Object
- `paymentMethod`: String (Enum: ['Razorpay', 'COD'])
- `paymentResult`: { id: String, status: String, update_time: String, email_address: String }
- `taxPrice`: Number
- `shippingPrice`: Number
- `totalPrice`: Number
- `isPaid`: Boolean
- `paidAt`: Date
- `isDelivered`: Boolean
- `deliveredAt`: Date
- `trackingNumber`: String
- `status`: String (Enum: ['Processing', 'Printed', 'Shipped', 'Delivered'])

### 4. Reviews
- `_id`: ObjectId
- `user`: ObjectId (Ref: Users)
- `product`: ObjectId (Ref: Products)
- `rating`: Number (1-5)
- `comment`: String
- `createdAt`: Date

### 5. Coupons
- `_id`: ObjectId
- `code`: String (Unique, uppercase)
- `discountPercentage`: Number
- `isActive`: Boolean
- `expiryDate`: Date

## API Endpoints (Backend Blueprint)

### Users
- `POST /api/users/register` - Create new user
- `POST /api/users/login` - Authenticate user & get token
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Products
- `GET /api/products` - Fetch all products (with pagination/filtering)
- `GET /api/products/:id` - Fetch single product
- `GET /api/products/category/:category` - Fetch products by category

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/myorders` - Get logged in user orders
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/pay` - Update order to paid (Razorpay webhook)

### Custom Uploads
- `POST /api/upload` - Upload image to cloud storage and return URL
