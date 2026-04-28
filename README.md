# 🛒 پروژه فروشگاه آنلاین (E-Commerce)

یک پروژه کامل فروشگاه آنلاین با استفاده از React و Node.js/Express

## 📋 فهرست مطالب

- [ویژگی‌ها](#ویژگیها)
- [تکنولوژی‌ها](#تکنولوژیها)
- [نصب و راه‌اندازی](#نصب-و-راهاندازی)
- [ساختار پروژه](#ساختار-پروژه)
- [API Endpoints](#api-endpoints)
- [نکات مهم](#نکات-مهم)

## ✨ ویژگی‌ها

### Frontend

- ✅ رابط کاربری مدرن و واکنش‌گرا با Tailwind CSS
- ✅ صفحه اصلی با فیلتر و جستجوی محصولات
- ✅ صفحه جزئیات محصول
- ✅ سبد خرید با همگام‌سازی با بک‌اند
- ✅ سیستم احراز هویت (ورود و ثبت نام)
- ✅ صفحه سبد خرید با امکان تغییر تعداد و حذف
- ✅ ثبت سفارش

### Backend

- ✅ RESTful API با Express.js
- ✅ احراز هویت با JWT
- ✅ مدیریت کاربران با Mongoose
- ✅ مدیریت محصولات
- ✅ مدیریت سبد خرید
- ✅ مدیریت سفارش‌ها
- ✅ بررسی موجودی محصولات
- ✅ کاهش خودکار موجودی پس از ثبت سفارش

## 🛠 تکنولوژی‌ها

### Frontend

- **React 19** - کتابخانه UI
- **React Router DOM** - مسیریابی
- **Axios** - درخواست‌های HTTP
- **Tailwind CSS** - استایل‌دهی
- **Framer Motion** - انیمیشن‌ها
- **Vite** - Build tool

### Backend

- **Node.js** - Runtime
- **Express.js** - Framework
- **MongoDB** - دیتابیس
- **Mongoose** - ODM
- **JWT** - احراز هویت
- **bcryptjs** - هش کردن رمز عبور
- **dotenv** - مدیریت متغیرهای محیطی

## 🚀 نصب و راه‌اندازی

### پیش‌نیازها

- Node.js (v18 یا بالاتر)
- MongoDB (محلی یا Atlas)
- npm یا yarn

### 1. کلون کردن پروژه

```bash
git clone <repository-url>
cd final-proj
```

### 2. راه‌اندازی Backend

```bash
cd backend
npm install
```

سپس فایل `.env` را در پوشه `backend` ایجاد کنید:

```env
MONGO_URI=mongodb://localhost:27017/final-proj
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
```

اجرای سرور:

```bash
npm run dev
```

سرور روی پورت 5000 اجرا می‌شود.

### 3. راه‌اندازی Frontend

```bash
cd frontend
npm install
```

اجرای برنامه:

```bash
npm run dev
```

برنامه روی پورت 5173 (یا پورت دیگری که Vite انتخاب کند) اجرا می‌شود.

### 4. Seed کردن دیتابیس

برای اضافه کردن محصولات نمونه، درخواست زیر را ارسال کنید:

```bash
curl -X POST http://localhost:5000/api/products/seed
```

یا از Postman/Thunder Client استفاده کنید.

**نکته**: برای seed مجدد محصولات (حذف و اضافه مجدد):

```bash
curl -X POST "http://localhost:5000/api/products/seed?force=true"
```

### 5. ایجاد کاربر ادمین

برای ایجاد کاربر ادمین، ابتدا یک کاربر عادی ثبت نام کنید، سپس در MongoDB یا از طریق API نقش کاربر را تغییر دهید:

**روش 1: از طریق MongoDB**

```javascript
// در MongoDB shell یا Compass
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } });
```

**روش 2: از طریق API (بعد از لاگین به عنوان ادمین)**

```bash
# ابتدا باید یک ادمین دیگر داشته باشید یا از MongoDB استفاده کنید
curl -X PUT http://localhost:5000/api/admin/users/USER_ID/role \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"role": "admin"}'
```

## 📁 ساختار پروژه

```
final-proj/
├── backend/
│   ├── src/
│   │   ├── data/
│   │   │   └── products.json
│   │   ├── middleware/
│   │   │   └── auth.middleware.js
│   │   ├── models/
│   │   │   ├── user.model.js
│   │   │   ├── product.model.js
│   │   │   └── order.model.js
│   │   └── routes/
│   │       ├── auth.routes.js
│   │       ├── product.routes.js
│   │       ├── cart.routes.js
│   │       ├── order.routes.js
│   │       └── admin.routes.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── ProductCard.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── ProductPage.jsx
    │   │   ├── Cart.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── admin/
    │   │   │   ├── Dashboard.jsx
    │   │   │   ├── Products.jsx
    │   │   │   ├── Orders.jsx
    │   │   │   └── Users.jsx
    │   │   └── user/
    │   │       └── Profile.jsx
    │   ├── api.js
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

## 🔌 API Endpoints

### احراز هویت (`/api/auth`)

- `POST /api/auth/register` - ثبت نام

  ```json
  {
    "name": "نام کاربر",
    "email": "user@example.com",
    "password": "password123"
  }
  ```

- `POST /api/auth/login` - ورود

  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```

- `GET /api/auth/me` - دریافت اطلاعات کاربر (نیاز به توکن)

### محصولات (`/api/products`)

- `GET /api/products` - دریافت همه محصولات
- `GET /api/products/:slug` - دریافت یک محصول
- `POST /api/products/seed` - اضافه کردن محصولات نمونه

### سبد خرید (`/api/cart`) - نیاز به احراز هویت

- `GET /api/cart` - دریافت سبد خرید
- `POST /api/cart` - افزودن/به‌روزرسانی آیتم
  ```json
  {
    "productId": "product_id",
    "qty": 2
  }
  ```
- `DELETE /api/cart/:id` - حذف آیتم
- `DELETE /api/cart` - خالی کردن سبد

### سفارش‌ها (`/api/orders`) - نیاز به احراز هویت

- `POST /api/orders` - ثبت سفارش
  ```json
  {
    "items": [
      {
        "product": "product_id",
        "qty": 2
      }
    ]
  }
  ```
- `GET /api/orders/my` - دریافت سفارش‌های کاربر

### پنل ادمین (`/api/admin`) - نیاز به نقش admin

- `GET /api/admin/stats` - دریافت آمار کلی
- `GET /api/admin/products` - لیست محصولات (با pagination)
- `POST /api/admin/products` - ایجاد محصول جدید
- `PUT /api/admin/products/:id` - به‌روزرسانی محصول
- `DELETE /api/admin/products/:id` - حذف محصول
- `GET /api/admin/users` - لیست کاربران (با pagination)
- `PUT /api/admin/users/:id/role` - تغییر نقش کاربر
- `DELETE /api/admin/users/:id` - حذف کاربر
- `GET /api/admin/orders` - لیست سفارشات (با pagination)
- `PUT /api/admin/orders/:id/status` - تغییر وضعیت سفارش

## ⚠️ نکات مهم

1. **امنیت**: در محیط production حتماً `JWT_SECRET` را به یک مقدار قوی و تصادفی تغییر دهید.

2. **MongoDB**: مطمئن شوید MongoDB در حال اجرا است. می‌توانید از MongoDB Atlas برای محیط production استفاده کنید.

3. **CORS**: تنظیمات CORS در `server.js` برای توسعه است. در production باید محدودتر شود.

4. **Validation**: اعتبارسنجی‌های بیشتری می‌تواند اضافه شود (مثلاً با استفاده از express-validator).

5. **Error Handling**: می‌توانید middleware مخصوص error handling اضافه کنید.

6. **Rate Limiting**: برای جلوگیری از سوء استفاده، rate limiting اضافه کنید.

7. **پنل ادمین**: برای دسترسی به پنل ادمین، کاربر باید نقش `admin` داشته باشد. می‌توانید از MongoDB یا API برای تغییر نقش استفاده کنید.

8. **Seed محصولات**: محصولات از فایل `backend/src/data/products.json` خوانده می‌شوند. می‌توانید این فایل را ویرایش کنید.

## 📝 Scripts

### Backend

- `npm run dev` - اجرای سرور با nodemon
- `npm start` - اجرای سرور

### Frontend

- `npm run dev` - اجرای برنامه در حالت توسعه
- `npm run build` - ساخت برای production
- `npm run preview` - پیش‌نمایش build

## 🤝 مشارکت

برای مشارکت در پروژه:

1. Fork کنید
2. Branch جدید بسازید (`git checkout -b feature/AmazingFeature`)
3. Commit کنید (`git commit -m 'Add some AmazingFeature'`)
4. Push کنید (`git push origin feature/AmazingFeature`)
5. Pull Request باز کنید

## 📄 لایسنس

این پروژه تحت لایسنس ISC است.

## 👨‍💻 نویسنده

ساخته شده با ❤️

---

**نکته**: این یک پروژه آموزشی است و برای استفاده در محیط production نیاز به بهبودهای امنیتی و بهینه‌سازی دارد.
