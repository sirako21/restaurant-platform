# Addis Fine Dining — Restaurant Management Platform

A modern, full-stack Restaurant Management System + Digital Menu + Online Ordering Platform with premium UX/UI and advanced admin management.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 16, React 19, TypeScript |
| **Styling** | Tailwind CSS v4, Framer Motion |
| **State** | Zustand |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **Backend** | Node.js, Express.js, TypeScript |
| **Database** | PostgreSQL |
| **ORM** | Prisma |
| **Auth** | JWT + Role-based access |
| **Validation** | Zod |

## Features

### Customer Website
- Modern landing page with animated hero section
- Full digital menu with categories, search, and filters
- Food detail modals with nutritional info and ingredients
- Add to cart with drawer UI
- Online ordering with checkout
- Multiple payment methods (Telebirr, Chapa, Stripe, Cash)
- Table reservations
- Customer authentication (login/register)
- Coupon system
- Dark/Light theme toggle
- Fully responsive (mobile, tablet, desktop)

### Admin Dashboard
- Analytics dashboard with revenue charts and order statistics
- Orders management with status tracking
- Menu management (add/edit/delete items)
- Reservation management
- Table management with visual floor plan
- Inventory tracking with low-stock alerts
- Staff management
- Settings panel (general, notifications, security, payments, appearance)

### Backend API
- RESTful API with Express.js
- JWT authentication with role-based access control
- Comprehensive CRUD operations for all entities
- Rate limiting and security headers
- Input validation with Zod
- Pagination and search support

## Database Schema

The system uses PostgreSQL with Prisma ORM. Key models:

- **Restaurant** — Multi-restaurant support
- **User** — Customers, staff, admins with role-based access
- **Staff** — Employee management with scheduling
- **Category** — Menu categories
- **MenuItem** — Items with variants, nutritional info, images
- **MenuVariant** — Size/variant options
- **Order/OrderItem** — Full order lifecycle
- **Payment** — Multi-gateway payment tracking
- **RestaurantTable** — Table management with QR support
- **Reservation** — Table booking system
- **InventoryItem** — Stock tracking
- **Supplier** — Supplier management
- **Review** — Customer ratings and reviews
- **Coupon** — Discount system
- **Notification** — Real-time notifications
- **ActivityLog** — Audit trail

## Project Structure

```
restaurant-platform/
├── frontend/                  # Next.js 16 App
│   ├── src/
│   │   ├── app/              # App Router pages
│   │   │   ├── admin/        # Admin dashboard pages
│   │   │   ├── menu/         # Digital menu
│   │   │   ├── login/        # Authentication
│   │   │   ├── register/     # Registration
│   │   │   ├── reservations/ # Table booking
│   │   │   ├── checkout/     # Order checkout
│   │   │   ├── about/        # About page
│   │   │   └── contact/      # Contact page
│   │   ├── components/       # Reusable components
│   │   │   ├── layout/       # Navbar, Footer, Providers
│   │   │   ├── home/         # Hero, FeaturedDishes, etc.
│   │   │   ├── menu/         # Menu components
│   │   │   ├── cart/         # Cart drawer
│   │   │   └── ui/           # Button, Skeleton, etc.
│   │   ├── store/            # Zustand state stores
│   │   └── lib/              # Utilities, API client
│   └── public/               # Static assets
├── backend/                   # Express.js API
│   ├── src/
│   │   ├── routes/           # API route handlers
│   │   ├── middleware/       # Auth, error handling
│   │   └── utils/            # Prisma client, helpers
│   └── prisma/
│       ├── schema.prisma     # Database schema
│       └── seed.ts           # Sample data
├── docker-compose.yml        # Docker setup
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+ (or Docker)
- npm or yarn

### 1. Clone and Install

```bash
git clone <repo-url>
cd restaurant-platform

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Database Setup

**Option A: Docker (recommended)**
```bash
docker compose up -d postgres
```

**Option B: Local PostgreSQL**

Create a database named `restaurant_db` and update the connection string.

### 3. Environment Variables

```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env with your database URL and JWT secret

# Frontend
echo 'NEXT_PUBLIC_API_URL=http://localhost:5000/api' > frontend/.env.local
```

### 4. Initialize Database

```bash
cd backend
npx prisma generate
npx prisma db push
npm run db:seed
```

### 5. Start Development Servers

```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm run dev
```

The app will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **API Health**: http://localhost:5000/api/health

### Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@addisfinedining.com | admin123 |
| Chef | chef@addisfinedining.com | staff123 |
| Waiter | waiter@addisfinedining.com | staff123 |
| Customer | customer@example.com | customer123 |

## API Documentation

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/profile` | Update profile |

### Menu
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/menu/:slug/items` | Get menu items |
| GET | `/api/menu/:slug/categories` | Get categories |
| GET | `/api/menu/item/:id` | Get item detail |
| POST | `/api/menu` | Create item (admin) |
| PUT | `/api/menu/:id` | Update item (admin) |
| DELETE | `/api/menu/:id` | Delete item (admin) |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Create order |
| GET | `/api/orders/my-orders` | User's orders |
| GET | `/api/orders/:id` | Order detail |
| PATCH | `/api/orders/:id/status` | Update status (admin) |
| POST | `/api/orders/:id/pay` | Process payment |

### Reservations
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/reservations` | Create reservation |
| GET | `/api/reservations/my-reservations` | User's reservations |
| PATCH | `/api/reservations/:id/status` | Update status (admin) |

### Analytics
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/analytics/dashboard/:id` | Dashboard stats |
| GET | `/api/analytics/sales/:id` | Sales analytics |

## Design System

### Color Palette

| Token | Light | Dark |
|-------|-------|------|
| Primary | `#e63946` | `#ff6b6b` |
| Secondary | `#f4a261` | `#f4a261` |
| Accent | `#2a9d8f` | `#4ecdc4` |
| Background | `#fafafa` | `#0f0f1a` |
| Surface | `#ffffff` | `#1a1a2e` |

### Typography
- **Font**: Geist Sans (system font fallback)
- **Headings**: Bold, gradient text for emphasis
- **Body**: Regular weight, muted color for secondary text

### UI Patterns
- **Glassmorphism**: Frosted glass effects with backdrop-blur
- **Gradients**: Primary-to-secondary for CTAs and accents
- **Shadows**: Soft shadows with color tinting
- **Border radius**: Consistent 12px/16px (`rounded-xl`/`rounded-2xl`)
- **Animations**: Framer Motion for page transitions and micro-interactions

## Deployment

### Docker
```bash
docker compose up -d
```

### Vercel (Frontend)
```bash
cd frontend
npx vercel
```

### Railway / Render (Backend)
Deploy the backend folder with:
- Build command: `npm run build`
- Start command: `npm start`
- Set environment variables accordingly

## User Roles

| Role | Access |
|------|--------|
| `SUPER_ADMIN` | Full system access, multi-restaurant |
| `ADMIN` | Restaurant management |
| `MANAGER` | Menu, orders, reservations, inventory |
| `CHEF` | Kitchen orders, order status |
| `WAITER` | Orders, tables, reservations |
| `CASHIER` | POS, payments |
| `DELIVERY` | Delivery orders |
| `CUSTOMER` | Public menu, ordering, reservations |

## License

MIT
