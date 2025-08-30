
# 🎓 Course Selling Backend (Pro)

A backend API for a course marketplace, built with **Node.js, Express, MongoDB, and JWT Auth**.  
Supports Students, Instructors, and Admins with role-based access.

---

## ✨ Features
- 🔐 JWT Authentication (Access + Refresh Tokens)
- 👥 Role-based Access (Student, Instructor, Admin)
- 📚 Courses CRUD + Admin Approval
- 🛒 Mock Purchases & Enrollments
- ⭐ Ratings & Reviews for Courses
- 📊 Admin Analytics (users, courses, purchases)
- 🛡️ Environment Variables in `.env`
- 🌱 Seed Script to auto-create demo users & courses

---

## 🚀 Getting Started

### 1. Clone & Install
```bash
git clone <https://github.com/dograhimanshu/Course-Selling-Backend.git>
cd course-selling-backend-pro
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```
Update `.env` with your values:
```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/CourseSelling-AppDB
JWT_SECRET=supersecretkey
JWT_REFRESH_SECRET=superrefreshsecret
```

### 3. Seed Demo Data
```bash
npm run seed
```
This creates:
- Admin → `admin@example.com` / `password123`
- Instructor → `instructor@example.com` / `password123`
- Student → `student@example.com` / `password123`

### 4. Run Locally
```bash
npm run dev
```
API will be running at `http://localhost:5000`.

---

## 📡 API Endpoints

### Auth
- `POST /auth/signup`  
- `POST /auth/login`  
- `POST /auth/refresh`  

### Courses
- `POST /courses` (Instructor)  
- `GET /courses`  
- `POST /courses/:id/review` (Student)  

### Purchases
- `POST /purchase/:courseId` (Student)  
- `GET /purchase/my` (Student)  

### Admin
- `PUT /admin/courses/:id/approve` (Admin)  
- `GET /admin/stats` (Admin)  

---

## 🌐 Deployment (Render)

1. Push project to GitHub  
2. On [Render](https://render.com) → New Web Service → Connect Repo  
3. Add environment variables (`MONGO_URI`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `PORT`)  
4. Build Command: `npm install`  
5. Start Command: `npm start`  
6. Done 🎉 Your API is live!  

---

## 🔮 Future Work
- Real Payment Integration (Stripe / PayPal)  
- Email Notifications (purchase confirmation, course approval)  
- Course Progress Tracking (mark lessons completed)  
- Wishlist & Recommendations  
- Instructor Payout Simulation  
- Redis Caching for faster browsing  
- Docker + CI/CD for scaling  
- Automated Testing (Jest/Mocha)  

---
