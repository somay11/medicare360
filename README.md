# 🏥 MediCare360

A production-ready, fully responsive full-stack healthcare management web application.

## 📋 Overview

MediCare360 is a modern healthcare SaaS platform that connects patients with doctors. It features role-based dashboards for **Patients**, **Doctors**, and **Admins**, appointment booking, medical records management, lab report viewing, digital pharmacy, and much more.

---

## 🚀 Tech Stack

### Frontend
- **React.js** (Vite)
- **JavaScript** (ES6+)
- **Tailwind CSS**
- **React Router DOM**
- **Axios**
- **Context API** (State Management)
- **React Hook Form** (Form Validation)
- **Recharts** (Data Visualization)
- **Lucide React** (Icons)
- **React Hot Toast** (Notifications)

### Backend
- **Node.js**
- **Express.js**
- **MongoDB** (Mongoose)
- **JWT** (Authentication)
- **bcryptjs** (Password Hashing)
- **Multer** (File Uploads)
- **Nodemailer** (Email Notifications)
- **Stripe** (Payment Processing)
- **Helmet** (Security Headers)
- **Express Rate Limit** (Rate Limiting)
- **CORS**

---

## 📁 Project Structure

```
medicare360/
├── backend/
│   ├── config/           # Database configuration
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Auth, error, upload, security middleware
│   ├── models/           # Mongoose models
│   ├── routes/           # Express routes
│   ├── uploads/          # File upload directory
│   ├── utils/            # Email, Stripe utilities
│   ├── .env              # Environment variables
│   ├── .env.production   # Production environment variables
│   ├── Dockerfile        # Docker configuration
│   ├── package.json
│   ├── seed.js           # Database seeding script
│   └── server.js         # Server entry point
│
└── frontend/
    ├── src/
    │   ├── components/   # Reusable UI components
    │   ├── context/      # Auth context
    │   ├── layouts/      # Public & Dashboard layouts
    │   ├── pages/        # Public & dashboard pages
    │   └── services/     # API service layer
    ├── .env.production   # Production frontend env
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.js
```

---

## ✨ Features

### Patient Portal
- 👤 Register & login with JWT authentication
- 📅 Book appointments with specialists
- 🗓️ View & manage upcoming/past appointments
- 📋 Access medical records & prescriptions
- 🧪 View lab reports & test results
- 💊 Digital pharmacy with cart & checkout
- 💳 Payment processing with Stripe
- 📧 Email notifications for appointments & lab results
- 👤 Update health profile (allergies, blood group, history)

### Doctor Dashboard
- 🩺 View & manage appointments
- ✅ Confirm/complete/cancel appointments
- 👥 Access patient roster & health profiles
- 📋 Create medical records & prescriptions
- 🧪 Create lab reports with file attachments
- 📈 Track practice stats & analytics
- 👤 Update professional profile

### Admin Panel
- 📊 Platform-wide analytics dashboard
- 👥 Manage all users (activate/deactivate/delete)
- 🩺 Monitor doctors & patients
- 📅 View all appointments
- 📋 Access all medical records
- 🧪 View all lab reports
- 💊 Manage pharmacy inventory
- 💳 View & manage invoices

### General
- 🔐 Role-based access control (Patient/Doctor/Admin)
- 🛡️ Secure password hashing with bcrypt
- 📱 Fully responsive design
- 🎨 Modern SaaS-grade UI/UX
- 🔔 Toast notifications
- 📊 Data visualization with Recharts
- 📁 File upload support for prescriptions & lab reports
- 🔔 Real-time notification center
- 💳 Stripe payment integration
- 📧 Email notifications

---

## 🛠️ Installation

### Prerequisites
- Node.js 18+
- MongoDB 5+ (local or Atlas)

### 1. Setup & Install All Dependencies

```bash
npm install
npm run install-all
```

### 2. Environment Configuration

#### Backend (`.env`)
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/medicare360
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

#### Frontend (`.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start the Application

```bash
npm run dev
```

This starts both the backend (port 5000) and frontend (port 5173) simultaneously.

---

## 🔑 Demo Accounts

| Role    | Email                    | Password    |
| ------- | ------------------------ | ----------- |
| Admin   | `admin@medicare360.com`  | `admin123`  |
| Doctor  | `sarah@medicare360.com`  | `doctor123` |
| Patient | `patient@medicare360.com`| `patient123`|

---

## 🚢 Production Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Start

```bash
# Build frontend
npm run build

# Start in production
npm run start:prod
```

### Docker Deployment

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down
```

---

## 🧪 API Endpoints

### Auth
| Method | Endpoint                  | Description          | Access  |
| ------ | ------------------------- | -------------------- | ------- |
| POST   | `/api/auth/register`      | Register user        | Public  |
| POST   | `/api/auth/login`         | Login user           | Public  |
| GET    | `/api/auth/me`            | Get current user     | Private |
| PUT    | `/api/auth/profile`       | Update profile       | Private |
| PUT    | `/api/auth/change-password`| Change password     | Private |

### Doctors
| Method | Endpoint                    | Description              | Access           |
| ------ | ---------------------------- | ------------------------ | ---------------- |
| GET    | `/api/doctors`               | Get all doctors          | Public           |
| GET    | `/api/doctors/specializations`| Get specializations     | Public           |
| GET    | `/api/doctors/:id`           | Get doctor details       | Public           |
| GET    | `/api/doctors/:id/appointments`| Get doctor's appointments | Doctor/Admin |
| GET    | `/api/doctors/:id/patients`  | Get doctor's patients    | Doctor/Admin     |
| GET    | `/api/doctors/:id/stats`     | Get doctor stats         | Doctor/Admin     |
| PUT    | `/api/doctors/:id`           | Update doctor            | Doctor/Admin     |

### Appointments
| Method | Endpoint                        | Description                  | Access      |
| ------ | -------------------------------- | ---------------------------- | ----------- |
| POST   | `/api/appointments`              | Create appointment           | Patient     |
| GET    | `/api/appointments`              | Get all appointments         | Admin       |
| GET    | `/api/appointments/my`           | Get my appointments          | Private     |
| GET    | `/api/appointments/:id`          | Get appointment details      | Private     |
| PUT    | `/api/appointments/:id/status`   | Update appointment status    | Doctor/Admin|
| PUT    | `/api/appointments/:id/cancel`   | Cancel appointment           | Private     |
| PUT    | `/api/appointments/:id/payment`  | Update payment               | Admin       |

### Patients
| Method | Endpoint                       | Description              | Access           |
| ------ | ------------------------------- | ------------------------ | ---------------- |
| GET    | `/api/patients`                 | Get all patients        | Doctor/Admin     |
| GET    | `/api/patients/:id`             | Get patient details     | Doctor/Admin     |
| GET    | `/api/patients/:id/appointments`| Get patient's appointments | Doctor/Admin  |
| GET    | `/api/patients/:id/records`     | Get patient's records   | Doctor/Admin     |
| GET    | `/api/patients/:id/labs`        | Get patient's lab reports | Doctor/Admin   |
| GET    | `/api/patients/:id/stats`       | Get patient stats       | Doctor/Admin     |
| PUT    | `/api/patients/:id`             | Update patient          | Patient/Admin    |

### Medical Records
| Method | Endpoint              | Description          | Access           |
| ------ | --------------------- | -------------------- | ---------------- |
| POST   | `/api/records`        | Create record        | Doctor/Admin     |
| GET    | `/api/records`        | Get all records      | Admin            |
| GET    | `/api/records/my`     | Get my records       | Private          |
| GET    | `/api/records/:id`    | Get record details   | Private          |
| PUT    | `/api/records/:id`    | Update record        | Doctor/Admin     |
| DELETE | `/api/records/:id`    | Delete record        | Admin            |

### Lab Reports
| Method | Endpoint       | Description          | Access           |
| ------ | -------------- | -------------------- | ---------------- |
| POST   | `/api/labs`    | Create lab report    | Doctor/Admin     |
| GET    | `/api/labs`    | Get all lab reports  | Admin            |
| GET    | `/api/labs/my` | Get my lab reports   | Private          |
| GET    | `/api/labs/:id`| Get lab report details | Private        |
| PUT    | `/api/labs/:id`| Update lab report    | Doctor/Admin     |
| DELETE | `/api/labs/:id`| Delete lab report    | Admin            |

### Pharmacy
| Method | Endpoint                    | Description              | Access      |
| ------ | --------------------------  | ------------------------ | ----------- |
| GET    | `/api/pharmacy/medicines`   | Get all medicines        | Public      |
| GET    | `/api/pharmacy/medicines/:id`| Get medicine details    | Public      |
| POST   | `/api/pharmacy/medicines`   | Create medicine          | Admin       |
| POST   | `/api/pharmacy/orders`      | Create order             | Patient     |
| GET    | `/api/pharmacy/orders/my`   | Get my orders            | Private     |
| POST   | `/api/pharmacy/payments/create-intent` | Create payment intent | Private |

### Invoices
| Method | Endpoint                    | Description              | Access      |
| ------ | --------------------------  | ------------------------ | ----------- |
| GET    | `/api/invoices`             | Get all invoices         | Private     |
| GET    | `/api/invoices/:id`         | Get invoice details      | Private     |
| POST   | `/api/invoices`             | Create invoice           | Admin       |
| POST   | `/api/invoices/:id/pay`     | Pay invoice              | Private     |
| POST   | `/api/invoices/:id/create-payment-intent` | Create payment intent | Private |

### Payments
| Method | Endpoint                    | Description              | Access      |
| ------ | --------------------------  | ------------------------ | ----------- |
| POST   | `/api/payments/create-intent` | Create payment intent   | Private     |
| POST   | `/api/payments/confirm`     | Confirm payment          | Private     |
| GET    | `/api/payments/status/:id`  | Check payment status     | Private     |

### Users (Admin)
| Method | Endpoint                   | Description             | Access |
| ------ | -------------------------  | ----------------------- | ------ |
| GET    | `/api/users`                | Get all users           | Admin  |
| GET    | `/api/users/stats/dashboard`| Get dashboard stats     | Admin  |
| GET    | `/api/users/:id`            | Get user details        | Admin  |
| PUT    | `/api/users/:id`            | Update user             | Admin  |
| DELETE | `/api/users/:id`            | Delete user             | Admin  |

### AI
| Method | Endpoint                    | Description              | Access      |
| ------ | --------------------------  | ------------------------ | ----------- |
| POST   | `/api/ai/symptom-check`     | Check symptoms with AI   | Public      |

### Uploads
| Method | Endpoint                    | Description              | Access      |
| ------ | --------------------------  | ------------------------ | ----------- |
| POST   | `/api/upload`               | Upload single file       | Private     |
| POST   | `/api/upload/multiple`      | Upload multiple files    | Private     |

### Notifications
| Method | Endpoint                    | Description              | Access      |
| ------ | --------------------------  | ------------------------ | ----------- |
| GET    | `/api/notifications`        | Get my notifications     | Private     |
| GET    | `/api/notifications/unread-count` | Get unread count  | Private     |
| PUT    | `/api/notifications/:id/read` | Mark as read           | Private     |
| PUT    | `/api/notifications/read-all` | Mark all as read       | Private     |
| DELETE | `/api/notifications/:id`    | Delete notification      | Private     |

---

## 🎨 Design System

- **Primary Color**: Blue (#2563eb) - Trust & reliability
- **Secondary Color**: Teal (#0d9488) - Health & vitality
- **Font**: Plus Jakarta Sans / Inter - Modern & clean
- **Style**: Cards, rounded corners, soft shadows, subtle animations

---

## 📜 License

MIT License

---

## 👨‍💻 Author

Built with ❤️ using React, Node.js, Express, and MongoDB.
