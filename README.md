# inventory-frontend

React frontend สำหรับ Inventory API

## setup

```bash
npm install
npm start
```

เปิด http://localhost:3000

## env

แก้ไฟล์ `.env` ให้ตรงกับ API server

```env
REACT_APP_API_URL=http://localhost:8080
```

## โครงสร้าง

```
src/
├── api/
│   └── client.js         ← fetch wrapper + login/logout
├── components/
│   ├── Modal.jsx
│   ├── Sidebar.jsx
│   └── Toast.jsx
├── pages/
│   ├── LoginPage.jsx
│   ├── ProductsPage.jsx
│   └── CategoriesPage.jsx
├── App.jsx
├── index.js
└── index.css
```

## หน้าที่มี

- **Login** — `/auth/token`
- **Products** — search, create, edit, delete
- **Categories** — list
# iiimomoniii-inventory_frontend
