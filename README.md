# INVENZA 🌌
> **Inventory Reimagined.** A visually stunning, real-time MERN stack inventory management platform built with deep glassmorphism and extreme responsiveness.

## ✨ Features
- **Cinematic UI/UX**: Overhauled with Tailwind V4, Framer Motion, and translucent glassmorphic components.
- **Dual-State Authorization**: Anonymous public view vs. secured Admin dashboard mutating data.
- **Live Search Matrix**: Search through products and barcodes instantly without round-tripping to MongoDB.
- **Smart Analytics**: Real-time statistical banners evaluating net inventory value, total stock breadth, and low stock thresholds.
- **Robust Database Interactions**: Built-in logic routes duplicate barcode additions natively into quantity increments.

## 🛠 Tech Stack
- **Frontend**: React (v18), TailwindCSS (v4 @postcss), Framer Motion, Lucide React Hooks, React Router DOM
- **Backend**: Node.js, Express, Mongoose, MongoDB
- **Tooling**: concurrently

## 🚀 Quick Start (Local Development)

### 1. Requirements
- Node.js (v18+)
- Local or Cloud MongoDB instance running

### 2. Configuration
Verify `backend/db.js` is properly pointing to your local MongoDB port.
```javascript
mongoose.connect("mongodb://127.0.0.1:27017/IMS", { ... })
```

### 3. Install & Boot
Using the newly configured root environment structure, you can initialize both nodes simultaneously:

```bash
# Install all required dependencies for root, frontend, and backend modules
npm run install:all

# Boot development environment (concurrently launches Backend on :3001 and Frontend on :3000)
npm start
```
*(Windows users can simply double-click `start.bat` after installation!)*

## 🌍 Production Deployment Guide (Vercel + Render)

To push Invenza into a production state, utilizing **Vercel** for the React Frontend and **Render** for the Node.js Backend is highly recommended due to their generous free tiers and CI/CD pipelining.

### 1. Deploying the Backend (Render)
1. Push your code to a GitHub repository.
2. Sign in to [Render](https://render.com/) and click **New Web Service**.
3. Connect your GitHub repository.
4. Set the **Root Directory** to `backend`.
5. Set the **Build Command** to `npm install`.
6. Set the **Start Command** to `npm run server` (or `node index.js`).
7. Once deployed, Render will provide you a URL (e.g., `https://invenza-api.onrender.com`).
8. Update `frontend/src/components/Products.js` and other components to replace `http://localhost:3001` with your new Render URL!

### 2. Deploying the Frontend (Vercel)
1. Sign in to [Vercel](https://vercel.com/) and click **Add New Project**.
2. Import the exact same GitHub repository.
3. In the Vercel project configuration:
   - Expand **Build and Output Settings**
   - Override the **Root Directory** to `frontend`.
4. Click **Deploy**. Vercel will automatically detect Create React App and build the optimized production bundles!

---
*Built for absolute hyper-reactivity.*
