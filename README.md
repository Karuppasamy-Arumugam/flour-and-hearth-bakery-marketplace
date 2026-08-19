# 🥖 Flour & Hearth — Multi-Vendor Bakery Marketplace

[![Deploy to GitHub Pages](https://github.com/Karuppasamy-Arumugam/flour-and-hearth-bakery-marketplace/actions/workflows/deploy.yml/badge.svg)](https://github.com/Karuppasamy-Arumugam/flour-and-hearth-bakery-marketplace/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-amber.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-purple.svg)](https://vite.dev/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-violet.svg)](https://getbootstrap.com/)

> **Handcrafted artisan bakes, delivered fresh from local master bakers to your doorstep.**

🌐 **Live Deployed Application**: [https://karuppasamy-arumugam.github.io/flour-and-hearth-bakery-marketplace/](https://karuppasamy-arumugam.github.io/flour-and-hearth-bakery-marketplace/)  
📦 **GitHub Repository**: [https://github.com/Karuppasamy-Arumugam/flour-and-hearth-bakery-marketplace](https://github.com/Karuppasamy-Arumugam/flour-and-hearth-bakery-marketplace)

---

## ⚠️ Important Disclaimer

> [!IMPORTANT]
> **This project is a frontend demonstration. Checkout, payments, contact submissions, newsletter subscriptions, and order processing are simulated locally. No real financial transactions are performed.**

---

## 📖 Brand Story & Purpose

In an era of industrialized bread factories and preservative-laden supermarket pastries, **Flour & Hearth** exists to unite independent neighborhood master bakeries into a single, luxurious collective. Customers can order stone-deck sourdough loaves, flaky viennoiserie, Paris-grade opera cakes, and certified allergen-free pastries in a single basket—all pulled from ovens at dawn and delivered warm in thermal packaging.

---

## ✨ Main Features

### 🏪 Multi-Vendor Bakery Collective
- **6 Vetted Master Bakeries**:
  1. **La Petite Parisienne Boulangerie** — Master French viennoiserie & baguettes (Chef Antoine Laurent).
  2. **Sweet Symphony Haute Pâtisserie** — Luxury macarons, Valrhona 70% chocolate entremets & opera cakes.
  3. **Heritage Hearth Ancient Grains** — 120-year sourdough mother culture, heirloom batards & Basque cheesecake.
  4. **Velvet Crumb Gourmet Cupcakery** — Molten-core gourmet cupcakes & single-origin espresso brownies.
  5. **Cinnamon & Spiced Nordic Bakes** — Swedish cardamom buns (Kardemummabullar) & fruit danishes.
  6. **Botanical & Pure Allergen-Free** — 100% certified dedicated gluten-free, vegan, keto & sugar-free bakes.
- **Dedicated Baker Profile Modals**: Discover kitchen bios, daily batch schedules, customer statistics, and dedicated menus.

### 🥐 26 Handcrafted Gourmet Products
- Organized across **6 distinct bakery categories** (Artisan Breads, Viennoiserie, Celebration Cakes, Cookies & Brownies, Tarts & Cheesecakes, Vegan & Gluten-Free).
- Every product includes:
  - High-res photography with resilient SVG/CSS fallback protection
  - Complete list of artisanal ingredients
  - Prominent allergen warning callouts
  - Dietary safety badges (Vegetarian, Vegan, Gluten-Free, Nut-Free, Eggless, Sugar-Free/Keto)
  - Baking schedule timing and portion serving sizes

### 🔍 Real-Time Discovery & Filter Engine
- **Instant Search**: Search across product names, bakeries, descriptions, and ingredients (e.g. *sourdough*, *valrhona*, *tahini*).
- **Multi-Dimensional Filters**:
  - Specialty Category
  - Artisan Bakehouse Vendor
  - Dietary Requirements (Vegetarian, Vegan, Gluten-Free, Nut-Free, Eggless, Sugar-Free/Keto)
  - Price Range Slider ($5 to $60)
  - Minimum Star Rating (4.8★, 4.9★, 4.95★)
  - Batch Availability (Fresh Daily In-Stock vs. Limited Artisan Run)
  - Saved Favorites Only
- **Sorting**: Recommended Bestsellers, Highest Rated, Price Low-to-High, Price High-to-Low, Alphabetical A-Z.
- **Active Filter Chips**: Removable individual filter tags and 1-click "Clear All Filters".

### 🛒 Shopping Basket & Promo Code Engine
- Slide-out cart drawer with animated steppers and item deletion.
- Real-time calculations: Subtotal, Delivery Fee (Free above $40), Promo Deductions, and Sales Tax (8.25%).
- Free courier progress indicator bar.
- Fulfillment toggle: **Doorstep Courier Delivery** vs **Bakery Hub Pickup**.
- Full `localStorage` persistence across browser refreshes.

### 🎟️ Verified Demo Promo Codes
| Coupon Code | Discount Type | Min. Order | Description |
| :--- | :--- | :--- | :--- |
| `WELCOME10` | **10% OFF** | $0.00 | 10% off entire order for new members |
| `SWEET15` | **$15.00 OFF** | $50.00 | $15 flat discount on orders over $50 |
| `FREESHIP` | **FREE DELIVERY** | $35.00 | Complimentary thermal courier delivery ($4.99 value) |

### 💳 Simulated Multi-Step Checkout
- Step-by-step validated checkout:
  1. **Customer Contact**: Full Name, Email format validation, Phone format validation.
  2. **Fulfillment & Schedule**: Street address, city, zip code, morning/noon/evening dispatch slot, special handling instructions.
  3. **Payment Method**: Demo Card (with dummy card preview), Apple Pay / Google Pay Demo, Cash on Delivery.
  4. **Order Summary & Terms**: Demonstration acknowledgment checkbox.
- **Celebratory Order Receipt**:
  - Unique order reference ID (`#FH-XXXXXX`).
  - Confetti burst animation (`canvas-confetti`).
  - Estimated arrival tracker and receipt breakdown saved to `localStorage`.

### 💖 Saved Favorites & Product Detail Modals
- Heart toggle button on every product card and modal with instant feedback.
- Dedicated Favorites Drawer with one-click "Add All to Basket" action.
- Accessible modal with keyboard `Escape` support, zoomable image, and related bakery recommendations.

### 📱 Responsive & Accessible UI
- Mobile offcanvas menu with full touch and keyboard navigation.
- High-contrast warm bakery design system with zero broken layouts across 375px mobile, tablet, laptop, and 4K desktop screens.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [React 19](https://react.dev/) |
| **Build Tool** | [Vite 8](https://vite.dev/) |
| **Styling & Grid** | [Bootstrap 5.3](https://getbootstrap.com/) + Custom CSS Design System |
| **Iconography** | [Lucide React](https://lucide.dev/) |
| **Animation & FX** | [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) |
| **State & Storage** | React Context API + `localStorage` Persistence |
| **CI / CD Deployment** | GitHub Actions (`actions/deploy-pages@v4`) |

---

## 📁 Project Structure

```
flour-and-hearth-bakery-marketplace/
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Actions Pages deployment workflow
├── public/
│   └── favicon.svg                 # Custom SVG bakery favicon
├── src/
│   ├── assets/                     # Brand graphics & icons
│   ├── components/
│   │   ├── About/                  # Bakery story & craft ethos
│   │   ├── Cart/                   # Slide-out Cart Drawer & item steppers
│   │   ├── Categories/             # Category carousel & selector
│   │   ├── Checkout/               # Simulated checkout & Confetti confirmation
│   │   ├── Contact/                # Validated concierge contact form
│   │   ├── Favorites/              # Favorites drawer & filters
│   │   ├── Footer/                 # Footer with operating hours & social links
│   │   ├── Hero/                   # Hero banner with live search
│   │   ├── Navbar/                 # Sticky navbar & mobile drawer
│   │   ├── Newsletter/             # Validated newsletter with coupon reward
│   │   ├── ProductDetails/         # Product modal with ingredients & allergens
│   │   ├── Products/               # Product grid, filter sidebar, sort dropdown
│   │   ├── Promotions/             # Promo banner with 1-click copy codes
│   │   ├── Testimonials/           # Verified customer reviews
│   │   ├── UI/                     # Toast notifications, StarRating, DietaryBadge, ImageWithFallback
│   │   └── WhyUs/                  # 4 Core artisan quality pillars
│   ├── context/
│   │   ├── CartContext.jsx         # Cart state, quantities, coupons, totals, orders
│   │   ├── FavoritesContext.jsx    # Saved items & localStorage sync
│   │   └── ToastContext.jsx        # Notification toast queue
│   ├── data/
│   │   ├── categories.js           # 6 Bakery categories data
│   │   ├── products.js             # 26 Detailed bakery products
│   │   ├── promotions.js           # Coupon validation rules
│   │   ├── testimonials.js         # Customer reviews
│   │   └── vendors.js              # 6 Bakery vendor profiles
│   ├── App.jsx                     # Master application orchestrator
│   ├── index.css                   # Design tokens, variables & typography
│   └── main.jsx                    # Application entrypoint
├── index.html                      # SEO metadata & Google Fonts
├── package.json
├── vite.config.js                  # Configured with GitHub Pages base path
└── README.md
```

---

## 🚀 Local Installation & Setup Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18.0.0 or higher recommended)
- `npm` (comes bundled with Node.js)

### 1. Clone the Repository
```bash
git clone https://github.com/Karuppasamy-Arumugam/flour-and-hearth-bakery-marketplace.git
cd flour-and-hearth-bakery-marketplace
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 4. Build for Production
```bash
npm run build
```
Creates an optimized production bundle in the `dist/` directory.

### 5. Preview Production Build Locally
```bash
npm run preview
```

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).
